import { BasePage } from './base-page';
import type { Pages } from '../fixture/fixtures';

export class EecWhatIsTheProblemWithYourEVisaPage extends BasePage {
  readonly nameField = this.page.locator('#detail-full-name');
  readonly dobField = this.page.locator('#date-of-birth');
  readonly nationalityField = this.page.locator('#detail-nationality');
  readonly statusField = this.page.locator('#detail-status');
  readonly validFromField = this.page.locator('#detail-valid-from');
  readonly validToField = this.page.locator('#detail-valid-until');
  readonly niNoField = this.page.locator('#detail-nin');
  readonly photoField = this.page.locator('#detail-photo');
  readonly whatYouCanAndCannotDoInTheUkField = this.page.locator('#detail-restrictions');
  readonly shareCodeField = this.page.locator('#detail-share-code');
  readonly futureSpouseOrCivilPartnerNameField = this.page.locator('#detail-future-spouse-or-civil-partner-name');
  readonly shipAndPortDetailsField = this.page.locator('#detail-ship-and-port-details');
  readonly emailField = this.page.locator('#detail-signin-email');
  readonly phoneField = this.page.locator('#detail-signin-phone');
  readonly licenseField = this.page.locator('#detail-sponsor-licence-number');
  readonly problemNotListedField = this.page.locator('#detail-other');
  readonly problemNotListedOption = this.page.getByRole('checkbox', { name: /^My problem (?:isn't|is not) listed$/i });

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What is the problem with your eVisa? – Report an error with your eVisa'
      : 'What is the problem with your eVisa? – Report an error with your eVisa';
  }

  async selectProblem(option: string) {
    if (option.toLowerCase() === "my problem isn't listed") {
      await this.problemNotListedOption.check();
      return;
    }
    await this.selectCheckboxOrRadioOptionWithText(option);
  }

  async selectProblemAndContinue(option: string): Promise<void> {
    await this.selectProblem(option);
    await this.clickContinueButton();
  }

  async enterProblemDetails(pages: Pages, problem: string, value: string): Promise<void> {
    switch (problem.toLowerCase()) {
      case 'name':
        await pages.eecWhatIsYourCorrectNamePage.enterCorrectName(value);
        break;
      case 'date of birth':
        await pages.eecWhatIsYourDateOfBirthPage.enterCorrectDateOfBirth(value);
        break;
      case 'nationality':
        await pages.eecWhatIsYourCorrectNationalityPage.enterCorrectNationality(value);
        break;
      case 'status':
        await pages.eecWhatIsYourStatusPage.enterImmigrationStatus(value);
        break;
      case 'valid from':
        await pages.eecWhatIsValidFromPage.enterValidFromDate(value);
        break;
      case 'valid to':
        await pages.eecWhatIsValidToPage.enterValidToDate(value);
        break;
      case 'national insurance number':
        await pages.eecWhatIsYourNationalInsuranceNumberPage.enterCorrectNationalInsuranceNumber(value);
        break;
      case 'photo':
        await pages.eecWhatIsWrongWithYourPhotoPage.enterPhoto(value);
        break;
      case 'what you can and cannot do in the uk':
        await pages.eecWhatYouCanAndCannotDoInUkPage.enterRestrictionsDetails(value);
        break;
      case 'share code':
        await pages.eecWhatIsYourShareCodePage.enterShareCode(value);
        break;
      case 'future spouse or civil partner name':
        await pages.eecWhatIsYourFutureSpouseOrCivilPartnerNamePage.enterCorrectName(value);
        break;
      case 'ship and port details':
        await pages.eecShipAndPortDetailsPage.enterCorrectName(value);
        break;
      case 'email address to sign in to your account':
        await pages.eecWhatIsTheEmailAddressToSignInToYourAccountPage.enterEmailAddress(value);
        break;
      case 'phone number to sign in to your account':
        await pages.eecWhatIsYourPhoneNumberToSignInToYourAccountPage.enterPhoneNumber(value);
        break;
      case 'sponsor licence number':
        await pages.eecWhatIsYourSponsorLicenceNumberPage.enterCorrectSponsorLicenceNumber(value);
        break;
      case "my problem isn't listed":
        await pages.eecMyProblemIsNotListedPage.enterCorrectProblemNotListed(value);
        break;
      default:
        throw new Error(`Invalid EEC problem option: ${problem}`);
    }
  }

  async completeProblem(pages: Pages, problem: string, value: string): Promise<void> {
    await this.selectProblemAndContinue(problem);
    if (problem.toLowerCase() === 'name or passport numbers of accompanying adult') {
      const parts = value.trim().split('|');
      const count = parts.length > 1 ? parts.shift()!.trim() : '1';
      const details = parts.length ? parts.join('|') : value.trim();
      const numberOfAdultsPage = pages.eecHowManyAdultsHaveBeenApprovedToAccompanyAChildPage;

      await numberOfAdultsPage.assertPageTitle(await numberOfAdultsPage.expectedPageTitle());
      await numberOfAdultsPage.enterNumberOfAdults(count);
      await numberOfAdultsPage.clickContinueButton();

      if (count === '2') {
        const adultDetailsPage = pages.eecTwoAdultsHaveBeenApprovedToAccompanyAChildPage;
        await adultDetailsPage.assertPageTitle(await adultDetailsPage.expectedPageTitle());
        await adultDetailsPage.enterCorrectPassportNumbers(details);
        await adultDetailsPage.clickContinueButton();
      } else {
        const adultDetailsPage = pages.eecWhatIsTheNameOrPassportNumbersOfAccompanyingAdultPage;
        await adultDetailsPage.assertPageTitle(await adultDetailsPage.expectedPageTitle());
        await adultDetailsPage.enterCorrectAdultDetails(details);
        await adultDetailsPage.clickContinueButton();
      }
      return;
    }

    await this.enterProblemDetails(pages, problem, value);
    await pages.basePage.clickContinueButton();
  }

  async deselectCheckbox(option: string) {
    const checkbox = option.toLowerCase() === "my problem isn't listed"
      ? this.problemNotListedOption
      : this.page.getByRole('checkbox', { name: option, exact: true });
    await checkbox.uncheck();
  }
}
