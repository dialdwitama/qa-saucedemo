describe('Checkout', () => {
  beforeEach(() => {
    cy.login()
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="checkout"]').click()
  })

  const fillForm = () => {
    cy.get('[data-test="firstName"]').type('Test')
    cy.get('[data-test="lastName"]').type('User')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()
  }

  it('TC09 completes an order', () => {
    fillForm()
    cy.get('[data-test="finish"]').click()
    cy.get('[data-test="complete-header"]').should('contain', 'Thank you')
  })

  it('TC10 requires customer information', () => {
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'First Name is required')
  })

  // Checks the value the user pays, not only that the page appears
  it('TC11 shows a subtotal equal to the sum of item prices', () => {
    fillForm()
    cy.get('[data-test="subtotal-label"]').should('contain', '39.98')
  })

  it('TC16 cancels checkout and returns to the cart', () => {
    cy.get('[data-test="cancel"]').click()
    cy.url().should('include', '/cart.html')
    cy.get('[data-test="title"]').should('have.text', 'Your Cart')
  })

  it('TC17 requires a last name', () => {
    cy.get('[data-test="firstName"]').type('Test')
    cy.get('[data-test="postalCode"]').type('12345')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'Last Name is required')
  })

  it('TC18 requires a postal code', () => {
    cy.get('[data-test="firstName"]').type('Test')
    cy.get('[data-test="lastName"]').type('User')
    cy.get('[data-test="continue"]').click()
    cy.get('[data-test="error"]').should('contain', 'Postal Code is required')
  })

  it('TC19 shows tax and total for the selected items', () => {
    fillForm()
    cy.get('[data-test="subtotal-label"]').should('contain', '39.98')
    cy.get('[data-test="tax-label"]').should('contain', '3.20')
    cy.get('[data-test="total-label"]').should('contain', '43.18')
  })

  it('TC20 displays the complete-order information', () => {
    fillForm()
    cy.get('[data-test="finish"]').click()
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!')
    cy.get('[data-test="complete-text"]').should('contain', 'Your order has been dispatched')
  })
})
