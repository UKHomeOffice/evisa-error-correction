import { test as base } from 'playwright-bdd';
import { BasePage } from '../pages/base-page';
import { eecAreYouCurrentlyInTheUkPage } from '../pages/eec-are-you-currently-in-the-uk-page';
import { eecAreYouCompletingThisOnBehalfOfSomeoneElsePage } from '../pages/eec-are-you-completing-this-on-behalf-of-someone-else-page';
import { eecBeforeYouReportAnErrorWithYourEVisaPage } from '../pages/eec-before-you-report-an-error-with-your-evisa-page';
import { eecCanYouAccessYourEVisaPage } from '../pages/eec-can-you-access-your-evisa-page';
import { eecCheckYourAnswersPage } from '../pages/eec-check-your-answers-page';
import { eecDoYouGetAsylumSupportPage } from '../pages/eec-do-you-get-asylum-support-page';
import { eecDoYouHavePermissionToStayInTheUkAsARefugeePage } from '../pages/eec-do-you-have-permission-to-stay-in-the-uk-as-a-refugee-page';
import { eecEnterYourTravelDocumentDetailsPage } from '../pages/eec-enter-your-travel-document-details-page';
import { eecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage } from '../pages/eec-what-is-your-flight-number-and-the-airport-you-will-leave-the-uk-from-page';
import { eecHaveYouBookedYourTravelToTheUkPage } from '../pages/eec-have-you-booked-your-travel-to-the-uk-page';
import { eecHowManyAdultsHaveBeenApprovedToAccompanyAChildPage } from '../pages/eec-how-many-adults-have-been-approved-to-accompany-a-child-page';
import { eecHowShouldWeContactYouAboutYourEVisaPage } from '../pages/eec-how-should-we-contact-you-about-your-evisa-page';
import { eecMyProblemIsNotListedPage } from '../pages/eec-my-problem-is-not-listed-page';
import { eecProvideMoreDetailsAboutTheErrorWithYourEvisaPage } from '../pages/eec-provide-more-details-about-the-error-with-your-evisa-page';
import { eecRequestSentPage } from '../pages/eec-request-sent-page';
import { eecShipAndPortDetailsPage } from '../pages/eec-ship-and-port-details-page';
import { eecTwoAdultsHaveBeenApprovedToAccompanyAChildPage } from '../pages/eec-two-adults-have-been-approved-to-accompany-a-child-page';
import { eecWhatAreYouTryingToDoPage } from '../pages/eec-what-are-you-trying-to-do-page';
import { eecWhatAreYourDetailsPage } from '../pages/eec-what-are-your-details-page';
import { eecWhatIsTheEmailAddressToSignInToYourAccountPage } from '../pages/eec-what-is-the-email-address-to-sign-in-to-your-account-page';
import { eecWhatIsTheNameOrPassportNumbersOfAccompanyingAdultPage } from '../pages/eec-what-is-the-name-or-passport-numbers-of-accompanying-adult-page';
import { eecWhatIsTheProblemWithYourEVisaPage } from '../pages/eec-what-is-the-problem-with-your-evisa-page';
import { eecWhatIsValidFromPage } from '../pages/eec-what-is-valid-from-page';
import { eecWhatIsValidToPage } from '../pages/eec-what-is-valid-to-page';
import { eecWhatIsWrongWithYourPhotoPage } from '../pages/eec-what-is-wrong-with-your-photo-page';
import { eecWhatIsYourCorrectNamePage } from '../pages/eec-what-is-your-correct-name-page';
import { eecWhatIsYourCorrectNationality as eecWhatIsYourCorrectNationalityPage } from '../pages/eec-what-is-your-correct-nationality-page';
import { eecWhatIsYourDateOfBirthPage } from '../pages/eec-what-is-your-date-of-birth-page';
import { eecWhatIsYourFutureSpouseOrCivilPartnerName as eecWhatIsYourFutureSpouseOrCivilPartnerNamePage } from '../pages/eec-what-is-your-future-spouse-or-civil-partner-name-page';
import { eecWhatIsYourNationalInsuranceNumberPage } from '../pages/eec-what-is-your-national-insurance-number-page';
import { eecWhatIsYourPhoneNumberToSignInToYourAccountPage } from '../pages/eec-what-is-your-phone-number-to-sign-in-to-your-account-page';
import { eecWhatIsYourShareCodePage } from '../pages/eec-what-is-your-share-code-page';
import { eecWhatIsYourSponsorLicenceNumber as eecWhatIsYourSponsorLicenceNumberPage } from '../pages/eec-what-is-your-sponsor-licence-number-page';
import { eecWhatIsYourStatusPage } from '../pages/eec-what-is-your-status-page';
import { eecWhatYouCanAndCannotDoInUkPage } from '../pages/eec-what-you-can-and-cannot-do-in-uk-page';
import { eecYourCurrentEvisaDetailsPage } from '../pages/eec-your-current-evisa-details-page';
import { eecDidYouPayForAPriorityOrSuperPriorityServicePage } from '../pages/eec-did-you-pay-for-a-priority-or-super-priority-service-page';

const pageClasses = {
  basePage: BasePage,
  eecAreYouCurrentlyInTheUkPage: eecAreYouCurrentlyInTheUkPage,
  eecAreYouCompletingThisOnBehalfOfSomeoneElsePage: eecAreYouCompletingThisOnBehalfOfSomeoneElsePage,
  eecBeforeYouReportAnErrorWithYourEVisaPage: eecBeforeYouReportAnErrorWithYourEVisaPage,
  eecCanYouAccessYourEVisaPage: eecCanYouAccessYourEVisaPage,
  eecCheckYourAnswersPage: eecCheckYourAnswersPage,
  eecDoYouGetAsylumSupportPage: eecDoYouGetAsylumSupportPage,
  eecDoYouHavePermissionToStayInTheUkAsARefugeePage: eecDoYouHavePermissionToStayInTheUkAsARefugeePage,
  eecEnterYourTravelDocumentDetailsPage: eecEnterYourTravelDocumentDetailsPage,
  eecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage: eecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage,
  eecHaveYouBookedYourTravelToTheUkPage: eecHaveYouBookedYourTravelToTheUkPage,
  eecHowManyAdultsHaveBeenApprovedToAccompanyAChildPage: eecHowManyAdultsHaveBeenApprovedToAccompanyAChildPage,
  eecHowShouldWeContactYouAboutYourEVisaPage: eecHowShouldWeContactYouAboutYourEVisaPage,
  eecMyProblemIsNotListedPage: eecMyProblemIsNotListedPage,
  eecProvideMoreDetailsAboutTheErrorWithYourEvisaPage: eecProvideMoreDetailsAboutTheErrorWithYourEvisaPage,
  eecRequestSentPage: eecRequestSentPage,
  eecShipAndPortDetailsPage: eecShipAndPortDetailsPage,
  eecTwoAdultsHaveBeenApprovedToAccompanyAChildPage: eecTwoAdultsHaveBeenApprovedToAccompanyAChildPage,
  eecWhatAreYouTryingToDoPage: eecWhatAreYouTryingToDoPage,
  eecDidYouPayForAPriorityOrSuperPriorityServicePage: eecDidYouPayForAPriorityOrSuperPriorityServicePage,
  eecWhatAreYourDetailsPage: eecWhatAreYourDetailsPage,
  eecWhatIsTheEmailAddressToSignInToYourAccountPage: eecWhatIsTheEmailAddressToSignInToYourAccountPage,
  eecWhatIsTheNameOrPassportNumbersOfAccompanyingAdultPage: eecWhatIsTheNameOrPassportNumbersOfAccompanyingAdultPage,
  eecWhatIsTheProblemWithYourEVisaPage: eecWhatIsTheProblemWithYourEVisaPage,
  eecWhatIsValidFromPage: eecWhatIsValidFromPage,
  eecWhatIsValidToPage: eecWhatIsValidToPage,
  eecWhatIsWrongWithYourPhotoPage: eecWhatIsWrongWithYourPhotoPage,
  eecWhatIsYourCorrectNamePage: eecWhatIsYourCorrectNamePage,
  eecWhatIsYourCorrectNationalityPage: eecWhatIsYourCorrectNationalityPage,
  eecWhatIsYourDateOfBirthPage: eecWhatIsYourDateOfBirthPage,
  eecWhatIsYourFutureSpouseOrCivilPartnerNamePage: eecWhatIsYourFutureSpouseOrCivilPartnerNamePage,
  eecWhatIsYourNationalInsuranceNumberPage: eecWhatIsYourNationalInsuranceNumberPage,
  eecWhatIsYourPhoneNumberToSignInToYourAccountPage: eecWhatIsYourPhoneNumberToSignInToYourAccountPage,
  eecWhatIsYourShareCodePage: eecWhatIsYourShareCodePage,
  eecWhatIsYourSponsorLicenceNumberPage: eecWhatIsYourSponsorLicenceNumberPage,
  eecWhatIsYourStatusPage: eecWhatIsYourStatusPage,
  eecWhatYouCanAndCannotDoInUkPage: eecWhatYouCanAndCannotDoInUkPage,
  eecYourCurrentEvisaDetailsPage: eecYourCurrentEvisaDetailsPage,
};

export type Pages = { [Key in keyof typeof pageClasses]: InstanceType<(typeof pageClasses)[Key]> };

export const test = base.extend<{ pages: Pages }>({
  pages: async ({ page }, use) => {
    await use({
      basePage: new BasePage(page),
      eecAreYouCurrentlyInTheUkPage: new eecAreYouCurrentlyInTheUkPage(page),
      eecAreYouCompletingThisOnBehalfOfSomeoneElsePage: new eecAreYouCompletingThisOnBehalfOfSomeoneElsePage(page),
      eecBeforeYouReportAnErrorWithYourEVisaPage: new eecBeforeYouReportAnErrorWithYourEVisaPage(page),
      eecCanYouAccessYourEVisaPage: new eecCanYouAccessYourEVisaPage(page),
      eecCheckYourAnswersPage: new eecCheckYourAnswersPage(page),
      eecDoYouGetAsylumSupportPage: new eecDoYouGetAsylumSupportPage(page),
      eecDoYouHavePermissionToStayInTheUkAsARefugeePage: new eecDoYouHavePermissionToStayInTheUkAsARefugeePage(page),
      eecEnterYourTravelDocumentDetailsPage: new eecEnterYourTravelDocumentDetailsPage(page),
      eecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage: new eecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage(page),
      eecHaveYouBookedYourTravelToTheUkPage: new eecHaveYouBookedYourTravelToTheUkPage(page),
      eecHowManyAdultsHaveBeenApprovedToAccompanyAChildPage: new eecHowManyAdultsHaveBeenApprovedToAccompanyAChildPage(page),
      eecHowShouldWeContactYouAboutYourEVisaPage: new eecHowShouldWeContactYouAboutYourEVisaPage(page),
      eecMyProblemIsNotListedPage: new eecMyProblemIsNotListedPage(page),
      eecProvideMoreDetailsAboutTheErrorWithYourEvisaPage: new eecProvideMoreDetailsAboutTheErrorWithYourEvisaPage(page),
      eecRequestSentPage: new eecRequestSentPage(page),
      eecShipAndPortDetailsPage: new eecShipAndPortDetailsPage(page),
      eecTwoAdultsHaveBeenApprovedToAccompanyAChildPage: new eecTwoAdultsHaveBeenApprovedToAccompanyAChildPage(page),
      eecWhatAreYouTryingToDoPage: new eecWhatAreYouTryingToDoPage(page),
      eecDidYouPayForAPriorityOrSuperPriorityServicePage: new eecDidYouPayForAPriorityOrSuperPriorityServicePage(page),
      eecWhatAreYourDetailsPage: new eecWhatAreYourDetailsPage(page),
      eecWhatIsTheEmailAddressToSignInToYourAccountPage: new eecWhatIsTheEmailAddressToSignInToYourAccountPage(page),
      eecWhatIsTheNameOrPassportNumbersOfAccompanyingAdultPage: new eecWhatIsTheNameOrPassportNumbersOfAccompanyingAdultPage(page),
      eecWhatIsTheProblemWithYourEVisaPage: new eecWhatIsTheProblemWithYourEVisaPage(page),
      eecWhatIsValidFromPage: new eecWhatIsValidFromPage(page),
      eecWhatIsValidToPage: new eecWhatIsValidToPage(page),
      eecWhatIsWrongWithYourPhotoPage: new eecWhatIsWrongWithYourPhotoPage(page),
      eecWhatIsYourCorrectNamePage: new eecWhatIsYourCorrectNamePage(page),
      eecWhatIsYourCorrectNationalityPage: new eecWhatIsYourCorrectNationalityPage(page),
      eecWhatIsYourDateOfBirthPage: new eecWhatIsYourDateOfBirthPage(page),
      eecWhatIsYourFutureSpouseOrCivilPartnerNamePage: new eecWhatIsYourFutureSpouseOrCivilPartnerNamePage(page),
      eecWhatIsYourNationalInsuranceNumberPage: new eecWhatIsYourNationalInsuranceNumberPage(page),
      eecWhatIsYourPhoneNumberToSignInToYourAccountPage: new eecWhatIsYourPhoneNumberToSignInToYourAccountPage(page),
      eecWhatIsYourShareCodePage: new eecWhatIsYourShareCodePage(page),
      eecWhatIsYourSponsorLicenceNumberPage: new eecWhatIsYourSponsorLicenceNumberPage(page),
      eecWhatIsYourStatusPage: new eecWhatIsYourStatusPage(page),
      eecWhatYouCanAndCannotDoInUkPage: new eecWhatYouCanAndCannotDoInUkPage(page),
      eecYourCurrentEvisaDetailsPage: new eecYourCurrentEvisaDetailsPage(page),
    });
  },
});

export const expect = test.expect;
