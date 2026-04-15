describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://cnn.com')
    cy.get('nb card', 'header')
    cy.contains('Sign in').click()
  })
  sign()
  {
    cy.get('input', 'button')
  }
})