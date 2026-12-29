@EECAccessibility
Feature: EEC accessibility

  Scenario Outline: Accessibility - Validate a view or update journey page by page
    Given I visit the E-Visa error correction page
    Then the "Are you currently in the UK?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you currently in the UK?"
    Then the "Can you access your eVisa?" EEC page should have no accessibility violations
    When I answer "Yes, I can see an eVisa in my UKVI account" on the EEC accessibility question "Can you access your eVisa?"
    Then the "What are you trying to do?" EEC page should have no accessibility violations
    When I answer "<intent>" on the EEC accessibility question "What are you trying to do?"
    Then the "Before you report an error with your eVisa" EEC page should have no accessibility violations
    When I continue from the EEC before-reporting page
    Then the "What is the problem with your eVisa?" EEC page should have no accessibility violations
    When I select the EEC problem "<problem>"
    Then the "<problem page>" EEC page should have no accessibility violations
    When I enter "<value>" for the EEC problem "<problem>"
    Then the "Your current eVisa details" EEC page should have no accessibility violations
    When I complete EEC current eVisa details using "<reference type>"
    Then the "Do you have permission to stay in the UK as a refugee?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you have permission to stay in the UK as a refugee?"
    Then the "Do you get asylum support?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you get asylum support?"
    Then the "How should we contact you about your eVisa?" EEC page should have no accessibility violations
    When I complete EEC contact details by email
    Then the "Are you completing this form on behalf of someone else?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you completing this form on behalf of someone else?"
    Then the "What are your details?" EEC page should have no accessibility violations
    When I complete EEC representative details
    Then the "Check your answers before sending your request" EEC page should have no accessibility violations
    When I submit the EEC request
    Then the "Request sent" EEC page should have no accessibility violations

    Examples:
      | intent                                           | problem                                  | problem page                                                            | value                                       | reference type |
      | View your eVisa or prove your immigration status | Name                                     | What is your correct name?                                              | Hof Test                                    | BRP number     |
      | View your eVisa or prove your immigration status | Date of birth                            | What is your correct date of birth?                                     |                                  01/01/1978 | BRP number     |
      | View your eVisa or prove your immigration status | Nationality                              | What is your correct nationality?                                       | Spain                                       | BRP number     |
      | View your eVisa or prove your immigration status | Status                                   | What problem are you having with your immigration status?               | Skilled worker                              | BRP number     |
      | View your eVisa or prove your immigration status | Valid from                               | What is the correct date your visa is valid from?                       |                                  11/10/2020 | BRP number     |
      | View your eVisa or prove your immigration status | Valid to                                 | What is the correct date your visa is valid to?                         |                                  11/10/2030 | BRP number     |
      | View your eVisa or prove your immigration status | National Insurance number                | What is your correct National Insurance number?                         | QQ123456C                                   | BRP number     |
      | View your eVisa or prove your immigration status | Photo                                    | What is wrong with your photo?                                          | Photo does not match my identity            | BRP number     |
      | View your eVisa or prove your immigration status | What you can and cannot do in the UK     | What is wrong with the details of what you can and cannot do in the UK? | Can work only 20 hours during term time     | BRP number     |
      | View your eVisa or prove your immigration status | Share code                               | Which share code are you unable to create?                              | S1A2B3                                      | BRP number     |
      | View your eVisa or prove your immigration status | Future spouse or civil partner name      | What is the correct name of your future partner?                        | Hof Test                                    | BRP number     |
      | View your eVisa or prove your immigration status | Ship and port details                    | What is the name of the ship and port you will leave the UK from?       | MV Kent - Dover                             | BRP number     |
      | View your eVisa or prove your immigration status | Email address to sign in to your account | What is the correct email address to sign in to your account?           | sas.hof@example.com                         | BRP number     |
      | View your eVisa or prove your immigration status | Phone number to sign in to your account  | What is the correct phone number where you can receive security codes?  |                                 07876075243 | BRP number     |
      | Update your UKVI account details                 | Sponsor licence number                   | What is your correct sponsor licence number?                            | ABCdeF12345                                 | GWF number     |
      | View your eVisa or prove your immigration status | My problem isn't listed                  | My problem is not listed                                                | My BRP details are missing from the account | BRP number     |

  Scenario: Accessibility - Validate the route for a person who cannot access their eVisa
    Given I visit the E-Visa error correction page
    Then the "Are you currently in the UK?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you currently in the UK?"
    Then the "Can you access your eVisa?" EEC page should have no accessibility violations
    When I answer "No, I cannot access my eVisa or UKVI account" on the EEC accessibility question "Can you access your eVisa?"
    Then the "Before you report an error with your eVisa" EEC page should have no accessibility violations
    When I continue from the EEC before-reporting page
    Then the "Provide more details about the error with your eVisa" EEC page should have no accessibility violations
    When I provide more details about the EEC error
    Then the "Your current eVisa details" EEC page should have no accessibility violations
    When I complete EEC current eVisa details using "Passport number"
    Then the "Do you have permission to stay in the UK as a refugee?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you have permission to stay in the UK as a refugee?"
    Then the "Do you get asylum support?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you get asylum support?"
    Then the "How should we contact you about your eVisa?" EEC page should have no accessibility violations
    When I complete EEC contact details by email
    Then the "Are you completing this form on behalf of someone else?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you completing this form on behalf of someone else?"
    Then the "What are your details?" EEC page should have no accessibility violations
    When I complete EEC representative details
    Then the "Check your answers before sending your request" EEC page should have no accessibility violations
    When I submit the EEC request
    Then the "Request sent" EEC page should have no accessibility violations

  Scenario: Accessibility - Validate an EEC request completed by the applicant
    Given I visit the E-Visa error correction page
    Then the "Are you currently in the UK?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you currently in the UK?"
    Then the "Can you access your eVisa?" EEC page should have no accessibility violations
    When I answer "Yes, I can see an eVisa in my UKVI account" on the EEC accessibility question "Can you access your eVisa?"
    Then the "What are you trying to do?" EEC page should have no accessibility violations
    When I answer "View your eVisa or prove your immigration status" on the EEC accessibility question "What are you trying to do?"
    Then the "Before you report an error with your eVisa" EEC page should have no accessibility violations
    When I continue from the EEC before-reporting page
    Then the "What is the problem with your eVisa?" EEC page should have no accessibility violations
    When I select the EEC problem "Name"
    Then the "What is your correct name?" EEC page should have no accessibility violations
    When I enter "Hof Test" for the EEC problem "Name"
    Then the "Your current eVisa details" EEC page should have no accessibility violations
    When I complete EEC current eVisa details using "UKVI customer number"
    Then the "Do you have permission to stay in the UK as a refugee?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you have permission to stay in the UK as a refugee?"
    Then the "Do you get asylum support?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you get asylum support?"
    Then the "How should we contact you about your eVisa?" EEC page should have no accessibility violations
    When I complete EEC contact details by email
    Then the "Are you completing this form on behalf of someone else?" EEC page should have no accessibility violations
    When I answer "No" on the EEC accessibility question "Are you completing this form on behalf of someone else?"
    Then the "Check your answers before sending your request" EEC page should have no accessibility violations
    When I submit the EEC request
    Then the "Request sent" EEC page should have no accessibility violations

  Scenario Outline: Accessibility - Validate the accompanying adult details route
    Given I visit the E-Visa error correction page
    Then the "Are you currently in the UK?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you currently in the UK?"
    Then the "Can you access your eVisa?" EEC page should have no accessibility violations
    When I answer "Yes, I can see an eVisa in my UKVI account" on the EEC accessibility question "Can you access your eVisa?"
    Then the "What are you trying to do?" EEC page should have no accessibility violations
    When I answer "View your eVisa or prove your immigration status" on the EEC accessibility question "What are you trying to do?"
    Then the "Before you report an error with your eVisa" EEC page should have no accessibility violations
    When I continue from the EEC before-reporting page
    Then the "What is the problem with your eVisa?" EEC page should have no accessibility violations
    When I select the EEC problem "Name or passport numbers of accompanying adult"
    Then the "How many adults have been approved to accompany a child?" EEC page should have no accessibility violations
    When I choose "<adult count>" for the number of accompanying adults
    Then the "<adult details page>" EEC page should have no accessibility violations
    When I enter details for "<adult count>" accompanying adult
    Then the "Your current eVisa details" EEC page should have no accessibility violations
    When I complete EEC current eVisa details using "BRP number"
    Then the "Do you have permission to stay in the UK as a refugee?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you have permission to stay in the UK as a refugee?"
    Then the "Do you get asylum support?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you get asylum support?"
    Then the "How should we contact you about your eVisa?" EEC page should have no accessibility violations
    When I complete EEC contact details by email
    Then the "Are you completing this form on behalf of someone else?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you completing this form on behalf of someone else?"
    Then the "What are your details?" EEC page should have no accessibility violations
    When I complete EEC representative details
    Then the "Check your answers before sending your request" EEC page should have no accessibility violations
    When I submit the EEC request
    Then the "Request sent" EEC page should have no accessibility violations

    Examples:
      | adult count | adult details page                                                                 |
      |     1 adult | What are the correct details of the adult accompanying the child?                  |
      |    2 adults | What are the correct passport numbers of the adults approved to accompany a child? |

  Scenario: Accessibility - Validate the report an error route
    Given I visit the E-Visa error correction page
    Then the "Are you currently in the UK?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you currently in the UK?"
    Then the "Can you access your eVisa?" EEC page should have no accessibility violations
    When I answer "Yes, I can see an eVisa in my UKVI account" on the EEC accessibility question "Can you access your eVisa?"
    Then the "What are you trying to do?" EEC page should have no accessibility violations
    When I answer "Report an error with your eVisa" on the EEC accessibility question "What are you trying to do?"
    Then the "What is the problem with your eVisa?" EEC page should have no accessibility violations
    When I select the EEC problem "Sponsor licence number"
    Then the "What is your correct sponsor licence number?" EEC page should have no accessibility violations
    When I enter "ABCdeF12345" for the EEC problem "Sponsor licence number"
    Then the "Your current eVisa details" EEC page should have no accessibility violations
    When I complete EEC current eVisa details using "UAN number"
    Then the "Do you have permission to stay in the UK as a refugee?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you have permission to stay in the UK as a refugee?"
    Then the "Do you get asylum support?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you get asylum support?"
    Then the "How should we contact you about your eVisa?" EEC page should have no accessibility violations
    When I complete EEC contact details by email
    Then the "Are you completing this form on behalf of someone else?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you completing this form on behalf of someone else?"
    Then the "What are your details?" EEC page should have no accessibility violations
    When I complete EEC representative details
    Then the "Check your answers before sending your request" EEC page should have no accessibility violations
    When I submit the EEC request
    Then the "Request sent" EEC page should have no accessibility violations

  Scenario: Accessibility - Validate the UK address contact branch
    Given I visit the E-Visa error correction page
    Then the "Are you currently in the UK?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you currently in the UK?"
    Then the "Can you access your eVisa?" EEC page should have no accessibility violations
    When I answer "Yes, I can see an eVisa in my UKVI account" on the EEC accessibility question "Can you access your eVisa?"
    Then the "What are you trying to do?" EEC page should have no accessibility violations
    When I answer "Update your UKVI account details" on the EEC accessibility question "What are you trying to do?"
    Then the "Before you report an error with your eVisa" EEC page should have no accessibility violations
    When I continue from the EEC before-reporting page
    Then the "What is the problem with your eVisa?" EEC page should have no accessibility violations
    When I select the EEC problem "Name"
    Then the "What is your correct name?" EEC page should have no accessibility violations
    When I enter "Hof Test" for the EEC problem "Name"
    Then the "Your current eVisa details" EEC page should have no accessibility violations
    When I complete EEC current eVisa details using "I do not have a reference number"
    Then the "Do you have permission to stay in the UK as a refugee?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you have permission to stay in the UK as a refugee?"
    Then the "Do you get asylum support?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Do you get asylum support?"
    Then the "How should we contact you about your eVisa?" EEC page should have no accessibility violations
    When I complete EEC contact details by UK address
    Then the "Are you completing this form on behalf of someone else?" EEC page should have no accessibility violations
    When I answer "Yes" on the EEC accessibility question "Are you completing this form on behalf of someone else?"
    Then the "What are your details?" EEC page should have no accessibility violations
    When I complete EEC representative details
    Then the "Check your answers before sending your request" EEC page should have no accessibility violations
    When I submit the EEC request
    Then the "Request sent" EEC page should have no accessibility violations
