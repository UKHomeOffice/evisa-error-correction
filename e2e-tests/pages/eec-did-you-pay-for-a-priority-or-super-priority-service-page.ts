import { BasePage } from './base-page';

export class eecDidYouPayForAPriorityOrSuperPriorityServicePage extends BasePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Did you pay for a priority or super priority service? – Report an error with your eVisa'
      : 'Did you pay for a priority or super priority service? – Report an error with your eVisa';
  }

  async completeDidYouPayForAPriorityOrSuperPriorityServicePage(answer: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.selectCheckboxOrRadioOptionWithText(answer);
    await this.clickContinueButton();
  }
}