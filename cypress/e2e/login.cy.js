describe('Login', () => {
  it('TC01 logs in with a valid user', () => {
    cy.login()
    cy.url().should('include', '/inventory.html')
    cy.get('[data-test="title"]').should('have.text', 'Products')
  })

  const negativeCases = [
    ['TC02 rejects a wrong password', 'standard_user', 'wrong', 'do not match'],
    ['TC03 requires a username', '', 'secret_sauce', 'Username is required'],
    ['TC04 requires a password', 'standard_user', '', 'Password is required'],
    ['TC05 blocks a locked out user', 'locked_out_user', 'secret_sauce', 'locked out'],
  ]

  negativeCases.forEach(([title, username, password, message]) => {
    it(title, () => {
      cy.login(username, password)
      cy.get('[data-test="error"]').should('contain', message)
    })
  })

  it('TC12 logs out and returns to the login page', () => {
    cy.login()
    cy.logout()
  })
})
