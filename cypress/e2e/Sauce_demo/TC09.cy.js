const items = [
  {
    id: 'sauce-labs-backpack',
    name: 'Sauce Labs Backpack',
    desc: 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
    price: '$29.99',
  },
  {
    id: 'sauce-labs-bike-light',
    name: 'Sauce Labs Bike Light',
    desc: "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
    price: '$9.99',
  },
];

describe('Cart', () => {
  it('TC_CART_004: shows the correct item details', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // add both products
    items.forEach(({ id }) => {
      cy.get(`[data-test="add-to-cart-${id}"]`).click();
    });

    // open the cart
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.url().should('include', '/cart.html');
    cy.get('[data-test="inventory-item"]').should('have.length', items.length);

    // check each item
    items.forEach(({ name, desc, price }) => {
      cy.contains('[data-test="inventory-item"]', name).within(() => {
        cy.get('[data-test="inventory-item-name"]').should('have.text', name);
        cy.get('[data-test="inventory-item-desc"]').should('have.text', desc);
        cy.get('[data-test="inventory-item-price"]').should('have.text', price);
        cy.get('[data-test="item-quantity"]').should('have.text', '1');
      });
    });
  });
});