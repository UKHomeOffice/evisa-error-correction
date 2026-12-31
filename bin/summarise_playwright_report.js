'use strict';

const fs = require('node:fs');

const CATEGORIES = [
  { key: 'expected', label: 'Passed' },
  { key: 'unexpected', label: 'Failed' },
  { key: 'flaky', label: 'Flaky' },
  { key: 'skipped', label: 'Skipped' }
];
const PASS_GIF_URL = 'https://slack-imgs.com/?c=1&o1=ro&url=https%3A%2F%2Fmedia.giphy.com%2Fmedia%2F' +
  'xT5LMMETA7GN69gE7u%2Fgiphy.gif';
const FAIL_GIF_URL = 'https://slack-imgs.com/?c=1&o1=ro&url=https%3A%2F%2Fmedia.giphy.com%2Fmedia%2F' +
  'gXF3P4m5CMPTy%2Fgiphy.gif';

function parseExitCode(value) {
  if (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= 255) {
    return value;
  }
  if (typeof value === 'string' && /^(0|[1-9]\d{0,2})$/.test(value) && Number(value) <= 255) {
    return Number(value);
  }
  return null;
}

function collectOutcomes(suites, outcomes = []) {
  if (!Array.isArray(suites)) {
    throw new Error('test suites are missing or invalid');
  }

  for (const suite of suites) {
    if (!suite || typeof suite !== 'object' ||
        (suite.specs !== undefined && !Array.isArray(suite.specs))) {
      throw new Error('test suites are invalid');
    }
    for (const spec of suite.specs || []) {
      if (!spec || !Array.isArray(spec.tests)) {
        throw new Error('test entries are missing or invalid');
      }
      for (const test of spec.tests) {
        if (!test || !CATEGORIES.some(category => category.key === test.status)) {
          throw new Error('test outcomes are missing or invalid');
        }
        outcomes.push(test.status);
      }
    }
    collectOutcomes(suite.suites === undefined ? [] : suite.suites, outcomes);
  }
  return outcomes;
}

function buildSummary(report, rawExitCode, buildNumber, readError) {
  const playwrightExitCode = parseExitCode(rawExitCode);
  const issues = [];
  if (playwrightExitCode === null) {
    issues.push('Playwright exit status is missing or invalid');
  }
  if (typeof buildNumber !== 'string' || !buildNumber.trim()) {
    issues.push('Drone build number is missing');
  }
  if (readError) {
    issues.push(readError);
  }

  let counts = null;
  let percentages = null;
  let reported = null;
  let discovered = null;

  try {
    if (!report || typeof report !== 'object' || Array.isArray(report) ||
        !report.stats || typeof report.stats !== 'object' || !Array.isArray(report.errors)) {
      throw new Error('Playwright statistics or run errors are missing or invalid');
    }

    const outcomes = collectOutcomes(report.suites);
    discovered = outcomes.length;
    if (discovered === 0) {
      throw new Error('no test outcomes were reported');
    }

    counts = {};
    for (const { key } of CATEGORIES) {
      const count = report.stats[key];
      if (!Number.isSafeInteger(count) || count < 0) {
        throw new Error(`stats.${key} must be a non-negative integer`);
      }
      counts[key] = count;
    }

    reported = CATEGORIES.reduce((sum, { key }) => sum + counts[key], 0);
    if (!Number.isSafeInteger(reported)) {
      throw new Error('result count exceeds the supported integer range');
    }
    if (CATEGORIES.some(({ key }) =>
      counts[key] !== outcomes.filter(status => status === key).length)) {
      throw new Error('Playwright statistics do not match test outcomes');
    }
    if (playwrightExitCode === 0 && counts.unexpected > 0) {
      throw new Error('Playwright exited successfully despite unexpected test outcomes');
    }
    if (report.errors.length) {
      throw new Error(`${report.errors.length} Playwright run error(s); see build logs`);
    }

    percentages = Object.fromEntries(CATEGORIES.map(({ key }) =>
      [key, Number((counts[key] / discovered * 100).toFixed(1))]));
  } catch (error) {
    issues.push(error.message);
    counts = null;
    percentages = null;
    reported = null;
    discovered = null;
  }

  const valid = issues.length === 0;
  return {
    valid,
    testStatus: valid && playwrightExitCode === 0 ? 'Passed' : 'Failed',
    buildNumber: typeof buildNumber === 'string' && buildNumber.trim() ? buildNumber : null,
    playwrightExitCode,
    counts,
    percentages,
    reported,
    discovered,
    issues
  };
}

function summaryText(summary) {
  if (!summary.counts || !summary.percentages ||
      summary.reported === null || summary.discovered === null) {
    return [
      'Passed: N/A No Of Tests: N/A',
      'Failed: N/A No Of Tests: N/A',
      'Flaky: N/A No Of Tests: N/A',
      'Skipped: N/A No Of Tests: N/A',
      'Total Results Reported: unknown',
      `Results: INVALID (${summary.issues.join('; ') || 'Playwright results are invalid'})`
    ].join('\n');
  }

  const lines = CATEGORIES.map(({ key, label }) =>
    `${label}: ${summary.percentages[key].toFixed(1)}% No Of Tests: ${summary.counts[key]}`);
  lines.push(`Total Results Reported: ${summary.reported} of ${summary.discovered}`);
  if (!summary.valid) {
    lines.push(`Results: INVALID (${summary.issues.join('; ')})`);
  }
  return lines.join('\n');
}

function readOptionalFile(path) {
  try {
    return fs.readFileSync(path, 'utf8');
  } catch (error) {
    return null;
  }
}

function parseSummary(text) {
  if (!text) {
    return null;
  }
  try {
    const summary = JSON.parse(text);
    return summary && typeof summary === 'object' && !Array.isArray(summary) ? summary : null;
  } catch (error) {
    return null;
  }
}

function parseSavedExitCode(text, buildNumber) {
  if (typeof text !== 'string' || !buildNumber) {
    return null;
  }
  const match = text.trim().match(/^([^:\r\n]+):(0|[1-9]\d{0,2})$/);
  if (!match || match[1] !== buildNumber || Number(match[2]) > 255) {
    return null;
  }
  return Number(match[2]);
}

function cleanLine(value, fallback) {
  if (typeof value !== 'string' || !value.trim()) {
    return fallback;
  }
  return value.replace(/[\r\n]/g, ' ').trim();
}

function normalizeEnvironment(value) {
  const environment = cleanLine(value, 'unavailable');
  if (environment === 'unavailable' || /^https?:\/\//i.test(environment)) {
    return environment;
  }
  return `https://${environment}`;
}

function isSummaryValid(summary, buildNumber, exitCode) {
  if (!summary || summary.valid !== true ||
      summary.buildNumber !== buildNumber ||
      summary.playwrightExitCode !== exitCode ||
      !Number.isSafeInteger(exitCode) ||
      !Array.isArray(summary.issues) || summary.issues.length !== 0 ||
      !summary.counts || !summary.percentages ||
      !Number.isSafeInteger(summary.reported) ||
      !Number.isSafeInteger(summary.discovered) ||
      summary.reported !== summary.discovered || summary.discovered <= 0) {
    return false;
  }
  const countsValid = CATEGORIES.every(({ key }) =>
    Number.isSafeInteger(summary.counts[key]) && summary.counts[key] >= 0 &&
    typeof summary.percentages[key] === 'number' &&
    summary.percentages[key] === Number(
      (summary.counts[key] / summary.discovered * 100).toFixed(1)
    ));
  const countTotal = CATEGORIES.reduce((total, { key }) => total + summary.counts[key], 0);
  if (!countsValid || countTotal !== summary.reported) {
    return false;
  }
  return exitCode === 0 ? summary.testStatus === 'Passed' : summary.testStatus === 'Failed';
}

function renderSummary(summary) {
  const outcomeFieldsValid = summary && summary.counts && summary.percentages &&
    CATEGORIES.every(({ key }) =>
      Number.isSafeInteger(summary.counts[key]) &&
      typeof summary.percentages[key] === 'number');
  const totalsValid = summary &&
    (summary.reported === null || Number.isSafeInteger(summary.reported)) &&
    (summary.discovered === null || Number.isSafeInteger(summary.discovered));
  if (!summary || !Array.isArray(summary.issues) ||
      (summary.counts && !outcomeFieldsValid) || !totalsValid) {
    return [
      'Passed: N/A No Of Tests: N/A',
      'Failed: N/A No Of Tests: N/A',
      'Flaky: N/A No Of Tests: N/A',
      'Skipped: N/A No Of Tests: N/A',
      'Total Results Reported: unknown',
      'Results: INVALID (Playwright results summary is missing or invalid)'
    ].join('\n');
  }
  return summaryText(summary);
}

function buildPayload({
  summary,
  exitCodeText,
  buildNumber,
  buildLink,
  buildStatus,
  branch,
  environment,
  reportUrl
}) {
  const exitCode = parseSavedExitCode(exitCodeText, buildNumber);
  const resultsValid = isSummaryValid(summary, buildNumber, exitCode);
  const testStatus = resultsValid && exitCode === 0 ? 'Passed' : 'Failed';
  const summaryOutput = renderSummary(summary);
  const results = !resultsValid && !summaryOutput.includes('Results: INVALID')
    ? `${summaryOutput}\nResults: INVALID (Playwright status or summary is missing, invalid, or ` +
      'belongs to another build)'
    : summaryOutput;
  const preview = [
    '****************** Start of evisa-error-correction Test Report ******************',
    'Nightly Playwright Tests',
    `Status: ${testStatus}`
  ].join('\n');
  const resolvedBuildLink = cleanLine(buildLink, '');
  const build = resolvedBuildLink
    ? `<${resolvedBuildLink}|#${cleanLine(buildNumber, 'unknown')}>`
    : `#${cleanLine(buildNumber, 'unknown')}`;
  const resolvedReportUrl = cleanLine(reportUrl, '');
  let reportLink;
  if (/^https?:\/\//i.test(resolvedReportUrl)) {
    reportLink = `<${resolvedReportUrl}|View Test Report> (downloads the single-file HTML report)`;
  } else if (resolvedBuildLink) {
    reportLink = `<${resolvedBuildLink}|View Drone Build> (Allure report unavailable; see build logs)`;
  } else {
    reportLink = 'Allure report unavailable; see the Drone build logs.';
  }
  const fullReport = [
    'Service Name: Evisa Error Correction',
    'Service Abbreviation: EEC',
    `Status: ${cleanLine(buildStatus, 'unknown')}`,
    `Branch: ${cleanLine(branch, 'unknown')}`,
    `Environment: ${normalizeEnvironment(environment)}`,
    `Build: ${build}`,
    `Test Status: ${testStatus}`,
    '',
    'Test Results:',
    results,
    reportLink,
    '****************** End of Evisa Error Correction Test Report ******************'
  ].join('\n');

  return {
    text: preview,
    mrkdwn: false,
    attachments: [{
      color: testStatus === 'Passed' ? 'good' : 'danger',
      fallback: preview,
      text: fullReport,
      mrkdwn_in: ['text'],
      image_url: testStatus === 'Passed' ? PASS_GIF_URL : FAIL_GIF_URL
    }]
  };
}

function buildSlackPayload(args, env) {
  const [summaryPath, exitCodePath, reportUrlPath, outputPath] = args;
  if (!summaryPath || !exitCodePath || !reportUrlPath || !outputPath) {
    process.stderr.write(
      'Usage: node bin/summarise_playwright_report.js --slack-payload ' +
      '<summary-json> <exit-code-file> <report-url-file> <payload-json>\n'
    );
    process.exitCode = 1;
    return;
  }

  const summary = parseSummary(readOptionalFile(summaryPath));
  const payload = buildPayload({
    summary,
    exitCodeText: readOptionalFile(exitCodePath),
    buildNumber: env.DRONE_BUILD_NUMBER || '',
    buildLink: env.DRONE_BUILD_LINK,
    buildStatus: env.DRONE_BUILD_STATUS,
    branch: env.DRONE_BRANCH,
    environment: env.NIGHTLY_E2E_BASE_URL,
    reportUrl: readOptionalFile(reportUrlPath)
  });
  fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
}

function main(args = process.argv.slice(2), env = process.env) {
  if (args[0] === '--slack-payload') {
    buildSlackPayload(args.slice(1), env);
    return;
  }
  const [inputPath, textOutputPath, rawExitCode, jsonOutputPath, buildNumber] = args;
  if (!inputPath || !textOutputPath || !jsonOutputPath) {
    process.stderr.write(
      'Usage: node bin/summarise_playwright_report.js <playwright-json> <summary-txt> ' +
      '<playwright-exit-code> <summary-json> <build-number>\n'
    );
    process.exitCode = 1;
    return;
  }

  let report;
  let readError;
  try {
    report = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  } catch (error) {
    readError = `unable to read Playwright results: ${error.message}`;
  }

  const summary = buildSummary(report, rawExitCode, buildNumber, readError);
  const text = summaryText(summary);
  fs.writeFileSync(textOutputPath, `${text}\n`, 'utf8');
  fs.writeFileSync(jsonOutputPath, `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
  process.stdout.write(`${text}\n`);
  if (!summary.valid) {
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  buildPayload,
  buildSummary,
  parseSavedExitCode,
  parseSummary,
  summaryText
};
