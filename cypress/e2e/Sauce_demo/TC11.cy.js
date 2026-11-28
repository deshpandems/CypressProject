describe('Checkout', () => {
  it('TC_CHK_002: shows an error when all fields are blank', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // setup: add a product and go to checkout
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');

    // leave all fields blank and click Continue
    cy.get('[data-test="continue"]').click();

    // check the error message
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Error: First Name is required');

    // still on the same page
    cy.url().should('include', '/checkout-step-one.html');
  });
});