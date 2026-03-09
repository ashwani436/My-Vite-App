// describe('Login to Products E2E Test', () => {
//   beforeEach(() => {
//     // Visit the login page
//     cy.visit('/login')

//     // Enter valid credentials
//     cy.get('input[name="email"]').type('ashwani@gmail.com')
//     cy.get('input[name="password"]').type('Test@123')

//     // Click the login button
//     cy.get('button[type="submit"]').click()

//     // Wait for redirect to products page
//     cy.url({ timeout: 10000 }).should('include', '/products')
//   })

//   it('should redirect to products page after login', () => {
//     // This is already checked in beforeEach, but we can assert again
//     cy.url().should('include', '/products')
//   })

//   it('should display the product list container', () => {
//     cy.get('[data-testid="product-list"]').should('exist')
//   })

//   it('should render product items', () => {
//     // Wait for data to load
//     cy.get('[data-testid="product-item"]').should('have.length.greaterThan', 0)
//   })

//   it('should verify virtualization - limited DOM nodes', () => {
//     // The dataset has 1000 items, but only visible items should be in DOM
//     // Assuming the list height shows about 8-10 items at a time
//     cy.get('[data-testid="product-item"]').should('have.length.lessThan', 20)
//   })

//   it('should scroll and show new items', () => {
//     // Get initial items
//     cy.get('[data-testid="product-item"]').first().invoke('text').as('firstItem')

//     // Scroll to the bottom of the list
//     cy.get('[data-testid="product-list"]').scrollTo('bottom', { duration: 1000 })

//     // Wait a bit for scroll to complete
//     cy.wait(500)

//     // Check that new items are now visible (first item should be different)
//     cy.get('[data-testid="product-item"]').first().invoke('text').should('not.eq', '@firstItem')
//   })
// })