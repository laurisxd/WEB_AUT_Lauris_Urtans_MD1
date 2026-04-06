describe('Demo QA', () => {
  context('Selectable scenarios', () => {
    beforeEach(() => {
      cy.visit('selectable');
    });
 
    it('click and validate numbers', () => {
      // CLicks the "Grid" button.
        cy.get('#demo-tab-grid').click();

        // Click on numbers 2, 4, 6, 8.
        cy.get('#demo-tabpane-grid').find('li').eq(1).click();
        cy.get('#demo-tabpane-grid').find('li').eq(3).click();
        cy.get('#demo-tabpane-grid').find('li').eq(5).click();
        cy.get('#demo-tabpane-grid').find('li').eq(7).click();
        
// :)

        // Validate that the numbers are selected.
        // as known, counting numbers starts with 0, so 1 is 2, 3 is 4, 5 is 6 and 7 is 8.
        cy.get('#demo-tabpane-grid').find('li').eq(1).should('have.class', 'active');
        cy.get('#demo-tabpane-grid').find('li').eq(3).should('have.class', 'active');
        cy.get('#demo-tabpane-grid').find('li').eq(5).should('have.class', 'active');
        cy.get('#demo-tabpane-grid').find('li').eq(7).should('have.class', 'active');   
    
        // Validate that the numbers are not selected.
        cy.get('#demo-tabpane-grid').find('li').eq(0).should('not.have.class', 'active');
        cy.get('#demo-tabpane-grid').find('li').eq(2).should('not.have.class', 'active'); 
        cy.get('#demo-tabpane-grid').find('li').eq(4).should('not.have.class', 'active');
        cy.get('#demo-tabpane-grid').find('li').eq(6).should('not.have.class', 'active');
        cy.get('#demo-tabpane-grid').find('li').eq(8).should('not.have.class', 'active');
      });
  });
});