import { BasePage } from './base-page';

export class eecDoYouGetAsylumSupportPage extends BasePage {
  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Do you get asylum support? – Report an error with your eVisa'
      : 'Do you get asylum support? – Report an error with your eVisa';
  }

  async completeDoYouGetAsylumSupportPage(option: string) {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectCheckboxOrRadioOptionWithText(option);
    await this.clickContinueButton();
  }
}
