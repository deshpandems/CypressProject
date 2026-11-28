describe('End-to-end purchase', () => {
  it('TC_ORD_008: completes an order', () => {
    // 1. log in
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();
    cy.url().should('include', '/inventory.html');

    // 2. add a product
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');

    // 3. open the cart and check out
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.contains('[data-test="inventory-item-name"]', 'Sauce Labs Backpack')
      .should('be.visible');
    cy.get('[data-test="checkout"]').click();

    // 4. enter customer information
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('560001');
    cy.get('[data-test="continue"]').click();

    // 5. finish the order
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('[data-test="finish"]').click();

    // 6. check the result
    cy.url().should('include', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]')
      .should('have.text', 'Thank you for your order!');
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
  });
});