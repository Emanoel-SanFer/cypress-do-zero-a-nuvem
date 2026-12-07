Cypress.Commands.add('fillMandatoryFieldsAndSubmit', () => {  //Comando customizado para preencher os campos obrigatórios e enviar o formulário
    cy.get('#firstName').type('Chama')
    cy.get('#lastName').type('Euripinho')
    cy.get('#email').type('chama.euripinho@example.com')
    cy.get('#open-text-area').type('Teste.') 
    cy.get('button[type="submit"]').click()

})