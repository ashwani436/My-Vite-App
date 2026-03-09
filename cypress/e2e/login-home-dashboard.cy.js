/**
 * E2E: Login -> Home -> Dashboard -> Change username to ashwani.
 * - After login, user navigates to Home, then clicks Dashboard; dashboard loads.
 * - Clicking "Change user name to ashwani" updates the displayed name to ashwani.
 */

describe('Login to Home and Dashboard E2E', () => {
  const validEmail = 'ashwani@gmail.com';
  const validPassword = 'Test@123';

  beforeEach(() => {
    cy.visit('/login');
    cy.get('input[name="email"]').clear().type(validEmail);
    cy.get('input[name="password"]').clear().type(validPassword);
    cy.get('button[type="submit"]').click();
    // After login app redirects to /products; we then go to home
    cy.url({ timeout: 10000 }).should('satisfy', (url) => url.includes('/products') || url.includes('/home'));
  });

  it('after login user navigates to home then clicks Dashboard and dashboard loads', () => {
    // Navigate to home (click Home in header)
    cy.contains('a', 'Home').click();
    cy.url().should('include', '/home');

    // Click Dashboard in header
    cy.contains('a', 'Dashboard').click();
    cy.url().should('include', '/dashboard');

    // Dashboard component should be loaded
    cy.get('[data-testid="dashboard-page"]').should('exist');
    cy.get('[data-testid="dashboard-heading"]').should('be.visible').and('contain', 'Welcome to your Dashboard');
  });

  it('clicking Change user name to ashwani updates the displayed name to ashwani', () => {
    // Go to home then dashboard
    cy.contains('a', 'Home').click();
    cy.url().should('include', '/home');
    cy.contains('a', 'Dashboard').click();
    cy.url().should('include', '/dashboard');

    // Wait for dashboard to load
    cy.get('[data-testid="dashboard-page"]').should('exist');
    cy.get('[data-testid="dashboard-heading"]').should('be.visible');

    // Click the button to change user name to ashwani
    cy.get('[data-testid="change-name-ashwani"]').should('contain', 'Change user name to ashwani').click();

    // Heading should now show "ashwani"
    cy.get('[data-testid="dashboard-heading"]').should('contain', 'ashwani');
  });
});
