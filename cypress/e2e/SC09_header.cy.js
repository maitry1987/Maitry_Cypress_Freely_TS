/**
 * Test Case: Header Section Logo Verfication
 * Description: Verifies that the Freely logo is available in Header section of below pages
 * -https://www.freely.me/au
 * -https://www.freely.me/au/get-help
 * -https://www.freely.me/au/make-a-claim
 * -https://www.freely.me/au/sustainability
 * -https://www.freely.me/au/web-terms-of-use
 * -https://www.freely.me/us
 * -https://www.freely.me/us/get-help
 * -https://www.freely.me/us/make-a-claim
 * -https://www.freely.me/us/sustainability
 * -https://www.freely.me/us/web-terms-of-use
 */


describe('Freely Header Section & Country Dropdown', () => {

  // Variables
  const baseURL = 'https://www.freely.me/';
  const pages = ['au', 'au/get-help','au/make-a-claim','au/sustainability','au/web-terms-of-use','us','us/get-help','us/make-a-claim','us/sustainability','us/web-terms-of-use']; // Add more pages if needed
  const logoSelector = '.logo-lottie';           
                 
   // Ignore JS errors from the site
  beforeEach(() => {
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });
  });

  it('Should display header in each pages', () => {
    pages.forEach((page) => {
      // Visit each page
      cy.visit(baseURL + page);

      // Verify Freely logo is visible
      cy.get(logoSelector).should('be.visible');

     
    });
  });
});
