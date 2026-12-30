describe('Register form', () => {
  beforeEach(() => {
    cy.visit('/register');
  });

  it('is shown with all expected fields', () => {
    cy.contains('h5', 'Registration Form').should('be.visible');

    cy.get('form').should('be.visible');
    cy.get('input[formControlName="firstName"]').should('be.visible');
    cy.get('input[formControlName="lastName"]').should('be.visible');
    cy.get('input[formControlName="login"]').should('be.visible');
    cy.get('input[formControlName="password"]')
      .should('be.visible')
      .and('have.attr', 'type', 'password');

    cy.contains('button', 'Register').should('be.visible');
    cy.contains('button', 'Cancel').should('be.visible');
  });

  it('lets the user fill in the form', () => {
    cy.get('input[formControlName="firstName"]').type('Ada');
    cy.get('input[formControlName="lastName"]').type('Lovelace');
    cy.get('input[formControlName="login"]').type('ada');
    cy.get('input[formControlName="password"]').type('secret123');

    cy.get('input[formControlName="firstName"]').should('have.value', 'Ada');
    cy.get('input[formControlName="lastName"]').should('have.value', 'Lovelace');
    cy.get('input[formControlName="login"]').should('have.value', 'ada');
    cy.get('input[formControlName="password"]').should('have.value', 'secret123');
  });
});
