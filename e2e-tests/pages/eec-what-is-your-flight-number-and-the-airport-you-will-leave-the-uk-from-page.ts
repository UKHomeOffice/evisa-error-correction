import { BasePage } from './base-page';

export class EecWhatIsYourFlightNumberAndTheAirportYouWillLeaveTheUkFromPage extends BasePage {
  readonly flightNumber = this.page.locator('#correct-flight-number');
  readonly airport = this.page.locator('#correct-airport');

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What is your flight number and the airport you will leave the UK from? – Report an error with your eVisa'
      : 'What is your flight number and the airport you will leave the UK from? – Report an error with your eVisa';
  }

  async enterFlightAndAirport(flight: string, airport: string): Promise<void> {
    await this.type(this.flightNumber, flight);
    await this.type(this.airport, airport);
  }
}
