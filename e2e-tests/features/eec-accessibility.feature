@EECAccessibility
Feature: EEC accessibility

  Scenario: Accessibility T1 - Validate all problems in a view journey page by page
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
    When I select the following EEC problems
      | Name                                           |
      | Date of birth                                  |
      | Nationality                                    |
      | Status                                         |
      | Valid from                                     |
      | Valid to                                       |
      | National Insurance number                      |
      | Sponsor licence number                         |
      | Photo                                          |
      | Future spouse or civil partner name            |
      | Name or passport numbers of accompanying adult |
      | Ship and port details                          |
      | Must leave UK via (flight number and airport)  |
      | What you can and cannot do in the UK           |
      | Share code                                     |
      | Email address to sign in to your account       |
      | Phone number to sign in to your account        |
      | My problem isn't listed                        |
    Then the "What is your correct name?" EEC page should have no accessibility violations
    When I enter "Hof Test" for the EEC problem "Name"
    Then the "What is your correct date of birth?" EEC page should have no accessibility violations
    When I enter "01/01/1978" for the EEC problem "Date of birth"
    Then the "What is your correct nationality?" EEC page should have no accessibility violations
    When I enter "Spain" for the EEC problem "Nationality"
    Then the "What problem are you having with your immigration status?" EEC page should have no accessibility violations
    When I enter "Skilled worker" for the EEC problem "Status"
    Then the "What is the correct date your visa is valid from?" EEC page should have no accessibility violations
    When I enter "11/10/2020" for the EEC problem "Valid from"
    Then the "What is the correct date your visa is valid to?" EEC page should have no accessibility violations
    When I enter "11/10/2030" for the EEC problem "Valid to"
    Then the "What is your correct National Insurance number?" EEC page should have no accessibility violations
    When I enter "QQ123456C" for the EEC problem "National Insurance number"
    Then the "What is your correct sponsor licence number?" EEC page should have no accessibility violations
    When I enter "ABCdeF12345" for the EEC problem "Sponsor licence number"
    Then the "What is wrong with your photo?" EEC page should have no accessibility violations
    When I enter "Photo does not match my identity" for the EEC problem "Photo"
    Then the "What is the correct name of your future partner?" EEC page should have no accessibility violations
    When I enter "Hof Test" for the EEC problem "Future spouse or civil partner name"
    Then the "How many adults have been approved to accompany a child?" EEC page should have no accessibility violations
    When I choose "1 adult" for the number of accompanying adults
    Then the "What are the correct details of the adult accompanying the child?" EEC page should have no accessibility violations
    When I enter details for "1 adult" accompanying adult
    Then the "What is the name of the ship and port you will leave the UK from?" EEC page should have no accessibility violations
    When I enter "Kent Dover" for the EEC problem "Ship and port details"
    Then the "What is your flight number and the airport you will leave the UK from?" EEC page should have no accessibility violations
    When I enter the EEC flight number "BA123" and airport "Heathrow"
    Then the "What is wrong with the details of what you can and cannot do in the UK?" EEC page should have no accessibility violations
    When I enter "Can work only 20 hours during term time" for the EEC problem "What you can and cannot do in the UK"
    Then the "Which share code are you unable to create?" EEC page should have no accessibility violations
    When I enter "S1A2B3" for the EEC problem "Share code"
    Then the "What is the correct email address to sign in to your account?" EEC page should have no accessibility violations
    When I enter "sas.hof@example.com" for the EEC problem "Email address to sign in to your account"
    Then the "What is the correct phone number where you can receive security codes?" EEC page should have no accessibility violations
    When I enter "07876075243" for the EEC problem "Phone number to sign in to your account"
    Then the "My problem is not listed" EEC page should have no accessibility violations
    When I enter "My BRP details are missing from the account" for the EEC problem "My problem isn't listed"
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
#**********************************************************************************************************************************
#
#
#**********************************************************************************************************************************

  Scenario: Accessibility T2 - Validate the route for a person who cannot access my eVisa or UKVI account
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
#**********************************************************************************************************************************
#
#
#**********************************************************************************************************************************

  Scenario: Accessibility T3 - Validate an EEC request completed by the applicant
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
#**********************************************************************************************************************************
#
#
#**********************************************************************************************************************************

  Scenario: Accessibility T4 - Validate the accompanying 2 adult details route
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
    When I choose "2 adults" for the number of accompanying adults
    Then the "What are the correct passport numbers of the adults approved to accompany a child?" EEC page should have no accessibility violations
    When I enter details for "2 adults" accompanying adult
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
#**********************************************************************************************************************************
#
#
#**********************************************************************************************************************************

  Scenario: Accessibility T5 - Validate the report an error route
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
#**********************************************************************************************************************************
#
#
#**********************************************************************************************************************************

  Scenario: Accessibility T6 - Validate the UK address contact branch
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
#**********************************************************************************************************************************
#
#
#**********************************************************************************************************************************

  Scenario: Accessibility T7 - Validate the travel booked outside the UK branch
    Given I visit the E-Visa error correction page
    Then the "Are you currently in the UK?" EEC page should have no accessibility violations
    When I answer "No" on the EEC accessibility question "Are you currently in the UK?"
    Then the "Have you booked your travel to the UK?" EEC page should have no accessibility violations
    When I answer "No" on the EEC accessibility question "Have you booked your travel to the UK?"
    Then the "Enter your travel document details" EEC page should have no accessibility violations
    When I complete Enter your travel document details fields with the below details:
      | Document number        |    120383978A |
      | Country of nationality | Aland Islands |
      | Date of birth          |    01/01/2000 |
    Then the "Did you pay for a priority or super priority service?" EEC page should have no accessibility violations
    When I answer "I paid for a priority service" on the EEC accessibility question "Did you pay for a priority or super priority service?"
#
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
