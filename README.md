# Conduit — Cypress Lessons

Source code for the **Working with APIs** and **Advanced** sections of the
[Cypress UI Testing Mastery](https://bondaracademy.com/programs/cypress-ui-testing-mastery) program by Bondar Academy.

Each lesson from those sections has its own branch containing the code exactly as it looks at the end of that lesson. Check out a branch to get the working example for the concept you are studying.

Application under test: [conduit.bondaracademy.com](https://conduit.bondaracademy.com/) (API: `https://conduit-api.bondaracademy.com/api`).

## Getting started

```bash
git clone https://github.com/Bondar-Academy/conduit-cypress-lessons.git
cd conduit-cypress-lessons
npm install

git checkout <lesson-branch>   # e.g. git checkout api-mocking
npm install                    # branches add dependencies as lessons progress

npx cypress open               # interactive mode
npx cypress run                # headless mode
```

`master` is the bare starting point: a fresh Cypress installation with an empty spec, before any lesson code is written.

> Run `npm install` again after switching branches — later lessons introduce new packages (`@faker-js/faker`, `@cypress/grep`, reporters, etc.).

## Lesson branches

Branches are listed in the order the lessons are taught. Every branch builds on the previous one, so a branch also contains all the code from the lessons before it.

### Working with APIs

| Branch | What it demonstrates |
| --- | --- |
| `initial-setup` | Project setup: Cypress config, `baseUrl`, first spec |
| `api-mocking` | Intercepting network calls and mocking responses with `cy.intercept()` and fixtures |
| `modify-api-response` | Modifying a real API response on the fly before it reaches the UI |
| `router-matcher` | Precise request matching with the `RouteMatcher` options of `cy.intercept()` |
| `waiting-for-api-call` | Waiting for network calls with `cy.wait()` and asserting on the intercepted request/response |
| `data-setup-and-cleanup` | Creating and deleting test data over the API around a UI test |
| `api-testing` | Pure API tests with `cy.request()` — status codes, response body assertions |
| `headless-authorization` | Logging in through the API and injecting the JWT token into `localStorage` (`loginToApplication` custom command) |

### Advanced

| Branch | What it demonstrates |
| --- | --- |
| `environment-variables` | Cypress `env` values, `process.env` overrides, and a separate `cypress.dev.config.js` for multiple environments |
| `test-retries` | Automatic retries for flaky tests (`retries` in `openMode` / `runMode`) |
| `test-data-generator` | Generating unique test data with `@faker-js/faker` |
| `data-driven-test` | Running the same test against a data set (validation rules on the sign-up form) |
| `reporters` | Mochawesome and JUnit reports via `cypress-multi-reporters` and `reporter-config.json` |
| `docker` | Running the suite in a container with `Dockerfile` and `docker-compose.yml` |
| `test-tags` | Grouping and filtering tests with `@cypress/grep` tags |

## Environment variables

From the `environment-variables` lesson onwards, credentials can be supplied from outside the config:

```bash
USER_NAME=your@email.com PASSWORD=yourPassword npx cypress open
```

The later branches also expose npm scripts for the common runs, for example:

```bash
npm run cy:run:all      # clean reports, run all tests, merge JUnit results
```

## Running in Docker

On the `docker` and `test-tags` branches:

```bash
docker compose up --build
```

Reports are written to `cypress/reports` on the host through a mounted volume.

---

Want the full explanation behind every branch? The lessons are part of the
[Cypress UI Testing Mastery](https://bondaracademy.com/programs/cypress-ui-testing-mastery) program.
