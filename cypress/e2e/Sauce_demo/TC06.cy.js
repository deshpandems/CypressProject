describe('Product sorting', () => {
  it('TC_INV_005: sorts by price, low to high', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // choose "Price (low to high)"
    cy.get('[data-test="product-sort-container"]').select('lohi');
    cy.get('[data-test="product-sort-container"]').should('have.value', 'lohi');

    // check the order of the prices
    cy.get('[data-test="inventory-item-price"]').should(($prices) => {
      const actual = [...$prices].map((el) => Number(el.innerText.replace('$', '')));

      expect(actual).to.deep.equal([7.99, 9.99, 15.99, 15.99, 29.99, 49.99]);
    });
  });
});