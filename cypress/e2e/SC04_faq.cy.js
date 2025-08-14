/**
 * Test Case: Freely FAQ Page Access
 * Description: Verifies that the FAQ page loads correctly and a specific question
 * can be expanded to view its answer. 
 * Precondition: Internet connection is active, and the website is accessible.
 * Steps:
 *  1. Navigate to the FAQ page.
 *  2. Verify the page loads without errors.
 *  3. Check that a key question is visible.
 *  4. Click the question to expand and verify the answer displays.
 * Expected Result:
 *  - FAQ page loads successfully.
 *  - Key question is visible.
 *  - Clicking the question displays the answer.
 */

describe('Freely FAQ Page Access', () => {

  // Variables for the test
  const faqURL = 'https://www.freely.me/us/faq';
  const keyQuestionText = 'Why do I need travel insurance?';
   const answerKeyPhrase = 'insurance is important because';
  const answerSelector = '.faq__rt p';

   

  // Ignore JS errors from the site
  beforeEach(() => {
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });
  });

  it('Should load FAQ page and display answer for a key question', () => {
    // Step 1: Visit FAQ page
    cy.visit(faqURL);

    // Step 2: Verify page loaded successfully
    cy.url().should('include', '/faq');

    // Step 3: Verify key question is visible
    cy.contains(keyQuestionText).should('be.visible');

    // Step 4: Click the question to expand answer
    cy.contains(keyQuestionText).click();

    // Step 4: Verify the answer container is visible and contains the key phrase
    cy.get(answerSelector)
      .should('be.visible')
      .should('include.text', answerKeyPhrase);
  });
});
