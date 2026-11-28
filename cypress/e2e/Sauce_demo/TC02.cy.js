describe('Login error', () => {
  it('shows an error for a wrong password, then dismisses it', () => {
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('wrong_pw');
    cy.xpath('//input[@id="login-button"]').click();

    // check the message
    cy.xpath
    ('//h3[@data-test="error"]').should('be.visible').and('contain.text', 'Epic sadface: Username and password do not match any user in this service');

    // close it using the X button
    cy.xpath('//h3[@data-test="error"]//button').click();
    cy.xpath('//h3[@data-test="error"]').should('not.exist');
  });
});