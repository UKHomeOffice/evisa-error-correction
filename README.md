# eVisa error correction (EEC)

eVisa error correction (EEC) is used by the public to register that details of their eVisa are incorrect.

## Description

- The service allows the user to register that details of their new eVisa are incorrect - for example: name, date of birth, nationality, photo, NIN or restrictions, share code and dates on the eVisa.
- The EEC form should not be used to register changes to previously correct information such as name, contact information or identity documents.
- The user is able to review all the answers provided to confirm their details prior to submission.
- Once the application is submitted, automated notifications are sent to the business and the user.

## Getting Started

- [Install & run locally](#install--run-the-application-locally)
- [Install & run locally with Docker Compose](#install--run-the-application-locally-with-docker-compose)
- [Install & run locally with VS Code Devcontainers](#install--run-the-application-locally-with-vs-code-dev-containers)

### Dependencies

- This form is built using the [HOF framework](https://github.com/UKHomeOfficeForms/hof)
- [Gov.uk Notify](https://www.notifications.service.gov.uk) to send notification emails

## Install & Run the Application locally

### Prerequisites

- [Node.js](https://nodejs.org/en/) - for supported versions see `engines.node` in [package.json](package.json)
- [Redis server](http://redis.io/download) running on default port 6379

### Setup

1. Create a `.env` file in the root directory and populate it with all the required environment variables for the project.
2. Install dependencies using the command `yarn`.
3. Start the service in development mode using `yarn run start:dev`.

## Install & Run the Application locally with Docker Compose

You can containerise the application using [Docker](https://www.docker.com). The `.devcontainer` directory includes a `docker-compose.dev.yml` file for orchestrating multi-container application.

### Prerequisites

- [Docker](https://www.docker.com)

### Setup

By following these steps, you should be able to install and run your application using a Docker Compose. This provides a consistent development environment across different machines and ensures that all required dependencies are available.

1. Make sure you have Docker installed and running on your machine. Docker is needed to create and manage your containers.

2. To configure your dev environment, copy `/.devcontainer/devcontainer.env.sample` to `devcontainer.env` in the same directory and fill in the necessary values. This ensures your development container is set up with the required environment variables.

3. Open a terminal, navigate to the project directory and run: `docker compose -f .devcontainer/docker-compose.dev.yml up -d`

4. Once the containers are built and started, you can go inside the app container: `docker exec -it devcontainer-hof-eec-app-1 sh` (note: Docker containers may be named differently)

5. Run the necessary commands to install dependencies `yarn` and `yarn start:dev` to start your application.

## Install & Run the Application locally with VS Code Dev Containers

Alternatively, if you are using [Visual Studio Code](https://code.visualstudio.com/) (VS Code), you can run the application with a [VS Code Dev Containers](https://code.visualstudio.com/docs/devcontainers/containers).

The `.devcontainer` folder contains the necessary configuration files for the devcontainer.

### Prerequisites

- [Docker](https://www.docker.com)
- [VS Code Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extention

### Setup

By following these steps, you should be able to run your application using a devcontainer in VS Code. The Dev Containers extension lets you use a Docker container as a full-featured development environment. This provides a consistent development environment across different machines and ensures that all required dependencies are available. A `devcontainer.json` file in this project tells VS Code how to access (or create) a development container with a well-defined tool and runtime stack.

1. Make sure you have Docker installed and running on your machine. Docker is needed to create and manage your containers.

2. Install the [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extention in VS Code. This extension allows you to develop inside a containerised environment.

3. To configure your dev environment, copy `/.devcontainer/devcontainer.env.sample` to `devcontainer.env` in the same directory and fill in the necessary values. This ensures your development container is set up with the required environment variables.

4. Run the `Dev Containers: Open Folder in Container...` command from the Command Palette (F1) or click on the Remote Indicator (≶) in the status bar. This command will build and start the devcontainer based on the configuration files in the `.devcontainer` folder.

5. Once the devcontainer is built and started, you will be inside the containerised environment. You can now work on your project as if you were working locally, but with all the necessary dependencies and tools installed within the container.

6. To start the application, open a terminal within VS Code by going to `View -> Terminal` or by pressing `Ctrl+backtick` (`Cmd+backtick` on macOS). In the terminal, navigate to the project directory if you're not already there.

7. Run the necessary commands to install dependencies `yarn` and `yarn start:dev` to start your application.

### Testing

#### Linting Tests

`$ yarn run test:lint`

#### Unit Tests

`$ yarn test:unit`

### Playwright E2E reports in Drone

Pull-request E2E runs publish a single-file Allure HTML report to the
`pr-<number>-allure-report` GitHub prerelease and create or update a marked PR
comment with its download link. This publication runs after both passing and
failing E2E tests.

The existing `nightly_e2e_playwright` Drone cron runs against the environment
configured by the `NIGHTLY_E2E_BASE_URL` secret. Configure that secret with the
EEC environment URL, and provide the existing `SAS_HOF_EMAIL` and
`session_secret` secrets required by the tests. The cron keeps its configured
schedule. It records a Playwright JSON report and build-bound JSON summary,
generates a single-file Allure report even when tests fail, and publishes the
HTML report to the `nightly-allure-report` GitHub prerelease.

Nightly Slack notifications use the existing
`slack_sas_hof_build_notify_webhook` secret and run after either a successful or
failed test/report step. The preview contains only the report heading, test
title, and Playwright status. The colored attachment contains Drone build
status, branch, environment, build link, outcome percentages and counts, and
the published report download link. Its GIF and attachment color reflect the
Playwright run, not the overall Drone status. Invalid or missing Playwright
results are reported as invalid and treated as failed. The downloaded
single-file Allure HTML report must be opened in a browser.

Report publishing uses a short-lived GitHub App installation token. Configure
the existing `hof_ukho_gh_app_id`, `hof_ukho_gh_app_pk`, and
`hof_ukho_gh_app_install_id` secrets. The App needs **Contents: read/write** for
releases and **Issues: read/write** for pull-request comments. The same
publisher handles PR and nightly reports; nightly publication does not create
a PR comment. Reports replace the previous asset for their release.

### Deployment

This application is containerised and ready for deployment on Kubernetes. Refer to the `kube/` directory for Kubernetes deployment scripts.
