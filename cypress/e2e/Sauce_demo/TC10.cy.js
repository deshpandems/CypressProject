describe('Checkout', () => {
  it('TC_CHK_001: accepts valid customer information', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // setup: add a product and open the cart
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();

    // go to checkout
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');

    // enter customer information
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('560001');
    cy.get('[data-test="continue"]').click();

    // the overview page opens
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('[data-test="title"]').should('have.text', 'Checkout: Overview');
    cy.contains('[data-test="inventory-item-name"]', 'Sauce Labs Backpack')
      .should('be.visible');
  });
});