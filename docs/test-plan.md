# SauceDemo QA Automation Test Plan

## Objective
Validate the core end-to-end user flows of the public SauceDemo practice application and demonstrate repeatable web automation using Cypress.

## Scope

### In scope
- Login with valid, invalid and locked-out accounts
- Logout and navigation back to the login page
- Add and remove products from the cart
- Continue shopping
- Sort inventory by price
- Checkout form validation
- Cart-to-checkout navigation
- Subtotal, tax and total calculations
- Order completion confirmation

### Out of scope
- Security testing
- Performance and load testing
- Cross-browser certification
- Visual/design regression testing
- API and database testing
- Real payment processing

## Test environment
- Application: https://www.saucedemo.com
- Browser: Cypress Electron for local baseline and CI
- Node.js: 22
- Cypress: 16.5.1
- Execution: 1280 x 720 desktop viewport

## Test types
- Positive and negative functional tests
- UI and navigation checks
- Data-driven negative login tests
- Calculated-value checks
- Smoke-style end-to-end regression coverage

## Entry criteria
- Application is reachable
- Dependencies are installed
- Public demo credentials are available
- Test environment has network access

## Exit criteria
- All automated specs run successfully
- No unresolved test failure is hidden or skipped
- Failures have diagnostics or workflow artifacts
- Test cases and README are aligned

## Test data
Standard public practice credentials are stored in `cypress/support/e2e.js`.
No production credentials or sensitive data are used.

## Risks
- Public demo availability or UI changes may affect external test stability
- Shared practice data may be modified during concurrent executions
- Electron behavior may differ from a user's primary browser

## Mitigation
- Use stable `data-test` selectors
- Keep tests independent and restart application state through `cy.visit('/')`
- Run with one retry in run mode
- Review failures before changing implementation
