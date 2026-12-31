import { DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

const { When, Then } = createBdd(test);

Then('the {string} EEC page should have no accessibility violations', async ({ pages }, heading: string) => {
  await expect(pages.basePage.headerText, `${heading} page heading`).toHaveText(heading);
  await test.step(`${heading}: Axe accessibility scan`, async () => {
    await pages.basePage.assertAccessibility();
  });
});

When('I answer {string} on the EEC accessibility question {string}', async ({ pages }, answer: string, question: string) => {
  switch (question.toLowerCase()) {
    case 'are you currently in the uk?':
      await pages.eecAreYouCurrentlyInTheUkPage.completeAreYouCurrentlyInTheUkPage(answer);
      break;
    case 'have you booked your travel to the uk?':
      await pages.eecHaveYouBookedYourTravelToTheUkPage.completeHaveYouBookedYourTravelToTheUkPage(answer, '');
      break;
    case 'can you access your evisa?':
      await pages.eecCanYouAccessYourEVisaPage.completeCanYouAccessYourEVisaPage(answer);
      break;
    case 'what are you trying to do?':
      await pages.eecWhatAreYouTryingToDoPage.completeWhatAreYouTryingToDoPage(answer);
      break;
    case 'do you have permission to stay in the uk as a refugee?':
      await pages.eecDoYouHavePermissionToStayInTheUkAsARefugeePage.completeDoYouHavePermissionToStayInTheUkAsARefugeePage(answer);
      break;
    case 'do you get asylum support?':
      await pages.eecDoYouGetAsylumSupportPage.completeDoYouGetAsylumSupportPage(answer);
      break;
    case 'are you completing this form on behalf of someone else?':
      await pages.eecAreYouCompletingThisOnBehalfOfSomeoneElsePage.completeAreYouCompletingThisOnBehalfOfSomeoneElsePage(answer);
      break;
    case 'did you pay for a priority or super priority service?':
      await pages.eecDidYouPayForAPriorityOrSuperPriorityServicePage.completeDidYouPayForAPriorityOrSuperPriorityServicePage(answer);
      break;
    default:
      throw new Error(`Unsupported EEC accessibility question: ${question}`);
  }
});

When('I continue from the EEC before-reporting page', async ({ pages }) => {
  await pages.eecBeforeYouReportAnErrorWithYourEVisaPage.completeBeforeYouReportAnErrorWithYourEVisaPage();
});

When('I select the EEC problem {string}', async ({ pages }, problem: string) => {
  await pages.eecWhatIsTheProblemWithYourEVisaPage.selectProblemAndContinue(problem);
});

When('I select the following EEC problems', async ({ pages }, problems: DataTable) => {
  test.setTimeout(180_000);
  for (const [problem] of problems.raw()) {
    await pages.eecWhatIsTheProblemWithYourEVisaPage.selectProblem(problem);
  }
  await pages.eecWhatIsTheProblemWithYourEVisaPage.clickContinueButton();
});

When('I enter {string} for the EEC problem {string}', async ({ pages }, value: string, problem: string) => {
  await pages.eecWhatIsTheProblemWithYourEVisaPage.enterProblemDetails(pages, problem, value);
  await pages.basePage.clickContinueButton();
});

When('I enter the EEC flight number {string} and airport {string}', async ({ pages }, flight: string, airport: string) => {
  await pages.eecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage.enterFlightAndAirport(flight, airport);
  await pages.eecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage.clickContinueButton();
});

When('I complete EEC current eVisa details using {string}', async ({ pages }, referenceType: string) => {
  let reference = '';
  switch (referenceType.toLowerCase()) {
    case 'brp number': reference = c.BRP_NUMBER; break;
    case 'gwf number': reference = c.GWF_NUMBER; break;
    case 'uan number': reference = c.UAN_NUMBER; break;
    case 'passport number': reference = c.PASSPORT_NUMBER; break;
    case 'ukvi customer number': reference = c.UKVI_CUSTOMER_NUMBER; break;
    case 'i do not have a reference number': break;
    default: throw new Error(`Unsupported EEC reference type: ${referenceType}`);
  }

  await pages.eecYourCurrentEvisaDetailsPage.completeCurrentEvisaDetailsPage(
    c.FULL_NAME,
    c.DOB_1978,
    c.NATIONALITY,
    referenceType,
    reference,
  );
});

When('I complete EEC contact details by email', async ({ pages }) => {
  await pages.eecHowShouldWeContactYouAboutYourEVisaPage.completeHowShouldWeContactYouAboutYourEvisaPage(
    'Email', c.SAS_HOF_EMAIL, '', '', '', '', '',
  );
});

When('I complete EEC contact details by UK address', async ({ pages }) => {
  await pages.eecHowShouldWeContactYouAboutYourEVisaPage.completeHowShouldWeContactYouAboutYourEvisaPage(
    'UK address',
    '',
    c.CONTACT_ADDRESS_LINE_1,
    '',
    c.CONTACT_TOWN,
    c.CONTACT_COUNTY,
    c.CONTACT_POSTCODE,
  );
});

When('I complete EEC representative details', async ({ pages }) => {
  await pages.eecWhatAreYourDetailsPage.completeWhatAreYourDetailsPage(c.FULL_NAME, c.SAS_HOF_EMAIL, 'Sponsor');
});

When('I choose {string} for the number of accompanying adults', async ({ pages }, count: string) => {
  const numberOfAdultsPage = pages.eecHowManyAdultsHaveBeenApprovedToAccompanyAChildPage;
  await numberOfAdultsPage.enterNumberOfAdults(count.split(' ')[0]);
  await numberOfAdultsPage.clickContinueButton();
});

When('I enter details for {string} accompanying adult', async ({ pages }, count: string) => {
  if (count.startsWith('1')) {
    const details = c.ONE_ACCOMPANYING_ADULT.split('|').slice(1).join('|');
    await pages.eecWhatIsTheNameOrPassportNumbersOfAccompanyingAdultPage.enterCorrectAdultDetails(details);
  } else if (count.startsWith('2')) {
    const details = c.TWO_ACCOMPANYING_ADULTS.split('|').slice(1).join('|');
    await pages.eecTwoAdultsHaveBeenApprovedToAccompanyAChildPage.enterCorrectPassportNumbers(details);
  } else {
    throw new Error(`Unsupported EEC accompanying adult count: ${count}`);
  }
  await pages.basePage.clickContinueButton();
});

When('I provide more details about the EEC error', async ({ pages }) => {
  await pages.eecProvideMoreDetailsAboutTheErrorWithYourEvisaPage.completeProvideMoreDetailsAboutTheErrorWithYourEvisaPage(c.TEXT_AREA_FIELD_DATA);
});

When('I submit the EEC request', async ({ pages }) => {
  await pages.eecCheckYourAnswersPage.completeCheckYourAnswersPage();
});
