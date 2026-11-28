describe('Login error', () => {
  it('shows an error for a blank field then dismisses it', () => {
    const username = '';   // '' means blank
    const password = 'secret_sauce';   // '' means blank

    cy.visit('https://www.saucedemo.com/');

    if (username !== '') {
      cy.xpath('//input[@placeholder="Username"]').type(username);
    }
    if (password !== '') {
      cy.xpath('//input[@placeholder="Password"]').type(password);
    }

    cy.xpath('//input[@id="login-button"]').click();

    let message;

    if (username === '' && password === '') {
      // 1st: both fields are blank
      message = 'Epic sadface: Username is required';
    } else if (username === '') {
      // 2nd: only username is blank
      message = 'Epic sadface: Username is required';
    } else if (password === '') {
      // 3rd: only password is blank
      message = 'Epic sadface: Password is required';
    } else {
      throw new Error('Keep at least one field blank');
    }

    // check the message (use the variable, not fixed text)
    cy.xpath('//h3[@data-test="error"]')
      .should('be.visible')
      .and('contain.text', message);

    // close it using the X button
    cy.xpath('//h3[@data-test="error"]//button').click();
    cy.xpath('//h3[@data-test="error"]').should('not.exist');
  });
});