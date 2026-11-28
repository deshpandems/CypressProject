describe('Cart', () => {
  it('TC_CART_001: adds one product to the cart', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // cart is empty at the start
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist');

    // add the Backpack
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // badge shows 1
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');

    // button changes to Remove
    cy.get('[data-test="remove-sauce-labs-backpack"]')
      .should('be.visible')
      .and('have.text', 'Remove');

    // the Add to cart button is gone
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').should('not.exist');
  });
});