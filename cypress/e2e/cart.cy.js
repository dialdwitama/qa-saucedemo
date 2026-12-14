describe('Inventory and cart', () => {
  beforeEach(() => cy.login())

  it('TC06 adds a product to the cart', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack')
  })

  it('TC07 removes a product from the cart', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
  })

  it('TC08 sorts products from lowest to highest price', () => {
    cy.get('[data-test="product-sort-container"]').select('lohi')
    cy.get('[data-test="inventory-item-price"]').should(($prices) => {
      const actual = [...$prices].map((el) => Number(el.innerText.replace('$', '')))
      expect(actual).to.deep.equal([...actual].sort((a, b) => a - b))
    })
  })

  it('TC13 sorts products from highest to lowest price', () => {
    cy.get('[data-test="product-sort-container"]').select('hilo')
    cy.get('[data-test="inventory-item-price"]').should(($prices) => {
      const actual = [...$prices].map((el) => Number(el.innerText.replace('$', '')))
      expect(actual).to.deep.equal([...actual].sort((a, b) => b - a))
    })
  })

  it('TC14 removes a product from the cart page', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()
    cy.get('[data-test="inventory-item"]').should('not.exist')
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist')
  })

  it('TC15 continues shopping from the cart page', () => {
    cy.get('[data-test="shopping-cart-link"]').click()
    cy.get('[data-test="continue-shopping"]').click()
    cy.url().should('include', '/inventory.html')
    cy.get('[data-test="title"]').should('have.text', 'Products')
  })
})
