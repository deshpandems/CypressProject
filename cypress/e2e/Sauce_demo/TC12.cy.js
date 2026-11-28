describe('Checkout overview', () => {
  it('TC_ORD_003: shows the correct totals for the Backpack', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // setup: add the Backpack and go to checkout
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();

    // enter customer information
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('560001');
    cy.get('[data-test="continue"]').click();
    cy.url().should('include', '/checkout-step-two.html');

    // check the totals
    cy.get('[data-test="subtotal-label"]').should('have.text', 'Item total: $29.99');
    cy.get('[data-test="tax-label"]').should('have.text', 'Tax: $2.40');
    cy.get('[data-test="total-label"]').should('have.text', 'Total: $32.39');
  });
});