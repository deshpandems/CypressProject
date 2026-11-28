describe('Logout', () => {
  it('TC_AUTH_006: logs out successfully', () => {
    // 1. log in
    cy.visit('https://www.saucedemo.com/');
    cy.xpath('//input[@placeholder="Username"]').type('standard_user');
    cy.xpath('//input[@placeholder="Password"]').type('secret_sauce');
    cy.xpath('//input[@id="login-button"]').click();

    // 2. confirm login worked
    cy.url().should('include', '/inventory.html');
    cy.getCookie('session-username').should('exist');

    // 3. open the menu and click Logout
    cy.xpath('//button[@id="react-burger-menu-btn"]').click();
    cy.xpath('//a[@data-test="logout-sidebar-link"]').should('be.visible').click();

    // 4. check that the login page is back
    cy.url().should('eq', 'https://www.saucedemo.com/');
    cy.xpath('//input[@id="login-button"]').should('be.visible');

    // 5. check that the session cookie is removed
    cy.getCookie('session-username').should('not.exist');
  });
});