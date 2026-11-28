const products = [
  { name: 'Sauce Labs Backpack',               price: '$29.99' },
  { name: 'Sauce Labs Bike Light',             price: '$9.99' },
  { name: 'Sauce Labs Bolt T-Shirt',           price: '$15.99' },
  { name: 'Sauce Labs Fleece Jacket',          price: '$49.99' },
  { name: 'Sauce Labs Onesie',                 price: '$7.99' },
  { name: 'Test.allTheThings() T-Shirt (Red)', price: '$15.99' },
];

describe('Product listing', () => {
  it('TC_INV_001: shows all products', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    cy.get('[data-test="inventory-item"]').should('have.length', 6);

    products.forEach(({ name, price }, index) => {
      cy.get('[data-test="inventory-item"]').eq(index).within(() => {
        cy.get('[data-test="inventory-item-name"]').should('have.text', name);
        cy.get('[data-test="inventory-item-price"]').should('have.text', price);
        cy.get('[data-test="inventory-item-desc"]').should('not.be.empty');
        cy.get('img').should('be.visible');
        cy.contains('button', 'Add to cart').should('be.visible');
      });
    });
  });
});