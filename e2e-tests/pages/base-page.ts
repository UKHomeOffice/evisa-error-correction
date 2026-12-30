import { expect, Locator, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export class BasePage {
  readonly headerText: Locator;
  readonly continueButton: Locator;
  readonly errorSummaryTitle: Locator;
  readonly errorSummaryItems: Locator;

  constructor(readonly page: Page) {
    this.headerText = page.locator('h1');
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    this.errorSummaryTitle = page.locator('#error-summary-title');
    this.errorSummaryItems = page.locator('.govuk-error-summary__list li');
  }

  async assertPageTitle(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(`${title} – GOV.UK`);
  }

  async assertAccessibility() {
    const results = await this.scanForAccessibilityIssues();
    // Record violations without stopping the test; it still fails in the final report.That what the expect.soft does.
    // Format violation details as JSON with two-space indentation for readability.
    expect.soft(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }

  async scanForAccessibilityIssues() {
    await this.page.waitForLoadState('load');
    await expect(this.headerText).toBeVisible();

    return new AxeBuilder({ page: this.page })
      // Runs axe in legacy mode: analyses/scans the current page context, without opening a new page
      .setLegacyMode()
      .withTags([
        'wcag2a',
        'wcag2aa',
      ])
      .analyze();
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async clickContinueButton(): Promise<void> {
    await this.click(this.continueButton);
  }

  async type(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
    await locator.press('Tab');
  }

  async selectCheckboxOrRadioOptionWithText(optionText: string) {
    if (!optionText || optionText.trim() === '') {
      throw new Error('Checkbox or Radio option text value cannot be null or blank.');
    }
    await this.page.getByRole('radio', { name: optionText, exact: true })
      .or(this.page.getByRole('checkbox', { name: optionText, exact: true })).check();
  }

  convertTextToDate(dateValue: string | null): string | null {
    if (dateValue == null) return null;

    const date = dateValue.trim().toLowerCase();
    if (!date) return dateValue;

    const now = new Date();

    const formatDate = (d: Date): string => {
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      return `${day}/${month}/${year}`;
    };

    const addDays = (d: Date, days: number) => {
      const newDate = new Date(d);
      newDate.setDate(newDate.getDate() + days);
      return newDate;
    };

    const addYears = (d: Date, years: number) => {
      const newDate = new Date(d);
      newDate.setFullYear(newDate.getFullYear() + years);
      return newDate;
    };

    const dateMappings: Record<string, () => Date> = {
      "yesterday's date": () => addDays(now, -1),
      "today's date": () => now,
      "tomorrow's date": () => addDays(now, 1),
      "less than 3 years ago": () => addDays(addYears(now, -3), 1),
      "less than 16 years ago": () => addDays(addYears(now, -16), 1),
      "less than 18 years ago": () => addDays(addYears(now, -18), 1),
      "19 years ago": () => addYears(now, -19),
      "more than 1 year in the future": () => addDays(addYears(now, 1), 1),
      "more than 100 years in the future": () => addDays(addYears(now, 100), 1),
      "more than 1 year ago": () => addDays(addYears(now, -1), -1),
      "more than 3 years ago": () => addDays(addYears(now, -3), -1),
      "more than 50 years ago": () => addDays(addYears(now, -50), -1),
      "more than 100 years ago": () => addDays(addYears(now, -100), -1),
      "more than 120 years ago": () => addDays(addYears(now, -120), -1),
      "more than 126 years ago": () => addDays(addYears(now, -126), -1),
    };

    const dateFn = dateMappings[date];
    return dateFn ? formatDate(dateFn()) : dateValue;
  }

  async enterDateOrDob(inputDate: string | null) {
    if (!inputDate?.trim()) return;

    const dayLocator: Locator = this.page.getByLabel('Day');
    const monthLocator: Locator = this.page.getByLabel('Month');
    const yearLocator: Locator = this.page.getByLabel('Year');

    const formattedDate = this.convertTextToDate(inputDate);

    if (!formattedDate) return;

    const dateParts = formattedDate.split('/');

    if (dateParts.length !== 3) {
      throw new Error('Invalid date format. Expected format: dd/mm/yyyy');
    }

    const [dayVal, monthVal, yearVal] = dateParts;

    await this.type(dayLocator, dayVal);
    await this.type(monthLocator, monthVal);
    await this.type(yearLocator, yearVal);
  }
}
