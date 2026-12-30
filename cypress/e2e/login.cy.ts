describe('Login form', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('is shown with all expected fields', () => {
    cy.contains('h5', 'Login Form').should('be.visible');

    cy.get('form').should('be.visible');
    cy.get('input[formControlName="login"]').should('be.visible');
    cy.get('input[formControlName="password"]')
      .should('be.visible')
      .and('have.attr', 'type', 'password');

    cy.contains('button', 'Login').should('be.visible');
  });

  it('lets the user fill in the form', () => {
    cy.get('input[formControlName="login"]').type('ada');
    cy.get('input[formControlName="password"]').type('secret123');

    cy.get('input[formControlName="login"]').should('have.value', 'ada');
    cy.get('input[formControlName="password"]').should('have.value', 'secret123');
  });
});
