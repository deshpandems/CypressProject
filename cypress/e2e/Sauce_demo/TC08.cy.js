describe('Cart', () => {
  it('TC_CART_003: removes a product from the products page', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // setup: add the Backpack
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');

    // remove it from the products page
    cy.get('[data-test="remove-sauce-labs-backpack"]').click();

    // badge disappears
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist');

    // Add to cart button returns
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .should('be.visible')
      .and('have.text', 'Add to cart');

    // Remove button is gone
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('not.exist');
  });
});