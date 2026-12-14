// Public demo credentials, shown on the saucedemo.com login page
Cypress.Commands.add('login', (username = 'standard_user', password = 'secret_sauce') => {
  cy.visit('/')
  if (username) cy.get('[data-test="username"]').type(username)
  if (password) cy.get('[data-test="password"]').type(password)
  cy.get('[data-test="login-button"]').click()
})

Cypress.Commands.add('logout', () => {
  cy.get('#react-burger-menu-btn').click()
  cy.get('[data-test="logout-sidebar-link"]').click()
  cy.url().should('include', 'saucedemo.com/')
  cy.get('[data-test="login-button"]').should('be.visible')
})
