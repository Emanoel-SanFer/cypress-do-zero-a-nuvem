describe('Central de Atendimento ao Cliente TAT', () => {                         // suite de teste
  beforeEach(() => {
    cy.visit('./src/index.html')

  })
  it('0 - verifica o título da aplicação', () => {                                // caso de teste
    cy.title().should('be.equal', 'Central de Atendimento ao Cliente TAT')        //should = deveria

  })
  it('1 - preenche os campos obrigatórios e envia o formulário', () => { 
   const longText = Cypress._.repeat('Lorem ipsum dolor sit amet, consectetur adipiscing elit. ', 10) //gera um texto longo para o campo de texto                              
    cy.get('#firstName').type('Chama')
    cy.get('#lastName').type('Euripinho')
    cy.get('#email').type('chama.euripinho@example.com')
    cy.get('#open-text-area').type(longText, { delay: 0 }) //delay = tempo de digitação do texto - default é 10ms.
    cy.get('button[type="submit"]').click() //click no botão de envio

    cy.get('.success').should('be.visible') //verifica se a mensagem de sucesso está visível   

  })
  it('2 - exibe mensagem de erro ao submeter o formulário com um email com formatação inválida', () => {                               
    cy.get('#firstName').type('Chama')
    cy.get('#lastName').type('Euripinho')
    cy.get('#email').type('chama.euripinhoaexample.com')
    cy.get('#open-text-area').type('Gostaria de saber mais sobre o serviço.')
    cy.get('button[type="submit"]').click() 

    cy.get('.error').should('be.visible') //verifica se a mensagem de erro está visível    

  })
  it('3 - exibe mensagem de erro ao inserir valor não-numérico', () => {                               
    cy.get('#firstName').type('Chama')
    cy.get('#lastName').type('Euripinho')
    cy.get('#email').type('chama.euripinho@example.com')
    cy.get('#phone').type('abcde').should('have.value', '')  //verifica se o campo de telefone está vazio 
    cy.get('button[type="submit"]').click() 

  })
  it('4 - exibe mensagem de erro quando o telefone se torna obrigatório mas não é preenchido antes do envio do formulário', () => {                               
    cy.get('#firstName').type('Chama')
    cy.get('#lastName').type('Euripinho')
    cy.get('#email').type('chama.euripinho@example.com')
    cy.get('#phone-checkbox').check() //marca a checkbox de telefone
    cy.get('#phone-checkbox').should('be.checked')
    cy.get('button[type="submit"]').click() // ou cy.contains ('button', 'Enviar).click() - verifica se o botão contém o texto 'Enviar' e clica nele  
    
    cy.get('.error').should('be.visible')

  })
  it('5 - preenche e limpa os campos nome, sobrenome, email e telefone', () => {                               
    cy.get('#firstName').type('Chama').should('have.value', 'Chama').clear().should('have.value', '')
    cy.get('#lastName').type('Euripinho').should('have.value', 'Euripinho').clear().should('have.value', '')
    cy.get('#email').type('chama.euripinho@example.com').should('have.value', 'chama.euripinho@example.com').clear().should('have.value', '')
    cy.get('#phone').type('17995855222').should('have.value', '17995855222').clear().should('have.value', '')

  })
  it('6 - exibe mensagem de erro ao submeter o formulário sem preencher os campos obrigatórios', () => {                               
    cy.get('button[type="submit"]').click()
    
    cy.get('.error').should('be.visible')

  })
  it('7 - envia o formulário com sucesso usando um comando customizado', () => {                               
    cy.fillMandatoryFieldsAndSubmit()  // se encontra dentro de cypress/support/commands.js

    cy.get('.success').should('be.visible')

  })
  it('8 - seleciona um produto (YouTube) por seu texto', () => {
    cy.get('#product').select('YouTube')
      .should('have.value', 'youtube')    
  
  })
    it('9 - seleciona um produto (Mentoria) por seu valor(value)', () => {
    cy.get('#product').select('mentoria')
      .should('have.value', 'mentoria')    
  
  })
   it('10 - seleciona um produto (Blog) por seu índice', () => {
    cy.get('#product').select(1) // seleciona o primeiro1 option (índice 2)
      .should('have.value', 'blog') 
         
  })
    it('11 - marca o tipo de atendimento "Feedback"', () => {
    cy.get('input[type="radio"][value="feedback"]').check()
      .should('be.checked')

  })
    it('12 - marca cada tipo de atendimento ', () => {
    cy.get('input[type="radio"]')
      .each(typeOfService => {
        cy.wrap(typeOfService).check()
          .should('be.checked')
      })

  })
  it('13 - marca ambos chechboxes, depois desmarca o ultimo', () => {
    cy.get('input[type="checkbox"]').check()  
      .should('be.checked')
      .last().uncheck()
      .should('not.be.checked')

  })
  
  it('14 - seleciona um arquivo da pasta fixtures', () => {
    cy.get('#file-upload')
      .selectFile('cypress/fixtures/example.json')
      .should($input => {
        expect($input[0].files[0].name).to.equal('example.json')
      })
  })
  it('15 - seleciona um arquivo simulando um drag-and-drop', () => {
    cy.get('#file-upload')
      .selectFile('cypress/fixtures/example.json', { action: 'drag-drop' }) //simula o arrastar e soltar do arquivo
      .should($input => {
        expect($input[0].files[0].name).to.equal('example.json')
      })
  })
  it('16 - seleciona um arquivo utilizando uma fixture para qual foi dada um alias', () => {
    cy.fixture('example.json').as('sampleFile') //cria um alias para o arquivo example.json
    cy.get('#file-upload')
      .selectFile('@sampleFile') 
      .should($input => {
        expect($input[0].files[0].name).to.equal('example.json')
      })
  })
  it('17 - verifica que a política de privacidade abre em outra aba sem a necessidade de um clique', () => {
    cy.contains('a','Política de Privacidade')
      .should('have.attr', 'href', 'privacy.html')  //verifica se o link contém o atributo href com o valor privacy.html
      .and('have.attr', 'target', '_blank') //verifica se o link contém o atributo target com o valor _blank
  })
  it('18 - acessa a página da política de privacidade removendo o target e então clicando no link', () => {
    cy.contains('a','Política de Privacidade')
      .invoke('removeAttr', 'target')  //remover o atributo(Attr) target do link para que ele abra na mesma aba
      .click()
  
    cy.contains('h1','CAC TAT - Política de Privacidade').should('be.visible') //verifica se o texto 'CAC TAT - Política de Privacidade' está visível na página de política de privacidade  
  })
    it.only('19 - encontre o gato escondido', () => {
    cy.get('#cat')
      .invoke('show') //invoke = invoca o método show() do jQuery para exibir o elemento escondido
      .should('be.visible') //verifica se o gato está visível

  })
})