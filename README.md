> **When i was in Solve Education, i have wrote some reflection as a QA here:** [Read my reflection post](https://drive.google.com/file/d/1hsGqlukxJygvDEQ2QCk9g9Nb5PVx6bbs/view?usp=sharing)

# SauceDemo QA Automation

End-to-end regression tests for [SauceDemo](https://www.saucedemo.com), built with Cypress 16.

## Portfolio purpose

This is an independent learning project created to demonstrate hands-on QA automation skills.
SauceDemo is a public practice application; it is not a real client or employer project.

## Scope
Login and logout, inventory sorting, cart operations, checkout validation, order totals and confirmation.

Out of scope: performance, security and visual testing.

## Project structure

```text
cypress/
  e2e/       Cypress test specifications
  support/   Shared Cypress commands
docs/
  bug-reports/  Bug report template
  test-plan.md  Test scope and execution strategy
.github/
  workflows/  GitHub Actions E2E workflow
```

## Technical highlights

- Cypress custom command for repeatable login/logout setup
- Separate specs for authentication, inventory/cart, and checkout behavior
- Data-driven negative login tests
- Assertions for navigation, UI state, sorting, validation, totals and confirmation messages
- Retry policy for transient failures in headless execution
- Fixed desktop viewport for repeatable test execution
- GitHub Actions workflow with Node.js setup and failure-artifact collection

## Test cases
| ID | Scenario | Type | Expected result |
|----|----------|------|-----------------|
| TC01 | Valid login | Positive | Product page opens |
| TC02 | Wrong password | Negative | Error message |
| TC03 | Empty username | Negative | "Username is required" |
| TC04 | Empty password | Negative | "Password is required" |
| TC05 | Locked out user | Negative | Access refused |
| TC06 | Add to cart | Positive | Badge shows 1, item listed |
| TC07 | Remove from cart | Positive | Badge disappears |
| TC08 | Sort by price, low to high | Positive | Prices ascending |
| TC09 | Complete checkout | Positive | Confirmation shown |
| TC10 | Checkout with empty form | Negative | "First Name is required" |
| TC11 | Order subtotal | Data check | Equals sum of item prices |
| TC12 | Logout | Positive | Login page is shown |
| TC13 | Sort price high to low | Positive | Prices descending |
| TC14 | Remove item from cart page | Positive | Item and badge disappear |
| TC15 | Continue shopping | Positive | Inventory page is shown |
| TC16 | Cancel checkout | Positive | User returns to the cart |
| TC17 | Checkout with empty last name | Negative | "Last Name is required" |
| TC18 | Checkout with empty postal code | Negative | "Postal Code is required" |
| TC19 | Order tax and total | Data check | Tax and total match the selected items |
| TC20 | Complete-order details | Positive | Confirmation header and dispatch text are shown |

## Run
Requires Node.js 22 or newer and network access to SauceDemo.

    npm ci
    npm test          # headless
    npm run test:headed
    npm run cy:open   # interactive

Before opening Cypress for the first time, install dependencies with `npm ci`.

## CI
The [GitHub Actions workflow](/.github/workflows/e2e.yml) installs dependencies and runs the complete Cypress suite on every push and pull request.
If a run fails, Cypress screenshots and videos are uploaded as workflow artifacts.

## Bug reports
See [the bug report template](/docs/bug-reports/TEMPLATE.md).

## Test strategy
See [the test plan](/docs/test-plan.md) for scope, test levels, environment, entry/exit criteria and risks.

