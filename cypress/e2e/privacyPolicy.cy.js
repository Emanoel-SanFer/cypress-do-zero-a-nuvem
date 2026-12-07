  it('0 - testa a página da política de privacidade de forma independente', () => {
    cy.visit('./src/privacy.html')

    cy.contains('h1','CAC TAT - Política de Privacidade').should('be.visible') //verifica se o texto 'CAC TAT - Política de Privacidade' está visível na página de política de privacidade  
    cy.contains('p','Talking About Testing').should('be.visible')
})