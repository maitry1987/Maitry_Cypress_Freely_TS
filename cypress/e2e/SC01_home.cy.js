/**
 * Test Case: Freely Homepage Load and Country Selection
 * Description: Verifies homepage load and Australia country selection using variables.
 */

describe('Freely Homepage Load', () => {
  
  // Variables for test
  const homepageURL = 'https://www.freely.me/';
  const countryPromptText = 'Choose your country of residence';
  const australiaHref = '/au';
  const australiaCountryName = 'Australia';

  // Ignore uncaught JS errors from the site
  beforeEach(() => {
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });
  });

  it('Should load homepage and click Australia', () => {
    // Step 1: Visit homepage
    cy.visit(homepageURL);

    // Step 2: Verify choose your country text is visible after loading the home page
    cy.contains(countryPromptText).should('be.visible');

    // Step 3: Click Australia using variable for href
    cy.get(`a[href="${australiaHref}"]`)
      .should('be.visible')  // Ensure link is visible
      .click();

    // Step 4: Verify URL includes 'au'
    cy.url().should('include', australiaHref);
  });
});
