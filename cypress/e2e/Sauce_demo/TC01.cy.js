describe   ('TC01 - Verify user can login successfully with valid credentials', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
    })

    it('Login with valid credentials', () => {
        cy.xpath('//input[@placeholder="Username"]').type('standard_user')
        cy.xpath('//input[@placeholder="Password"]').type('secret_sauce')
        cy.xpath('//input[@id="login-button"]').click()
        cy.url().should('include', 'https://www.saucedemo.com/inventory.html')
    })

})