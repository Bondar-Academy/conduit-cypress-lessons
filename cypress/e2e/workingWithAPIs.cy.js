/// <reference types="cypress" />

it('first test', () => {
    cy.intercept({method: 'GET', pathname: 'tags'}, { fixture: 'tags.json' })
    cy.intercept('GET', '**/articles*', { fixture: 'articles.json' })
    cy.loginToApplication()
})

it('modify api response', () => {
    cy.intercept('GET', '**/articles*', req => {
        req.continue( res => {
            res.body.articles[0].favoritesCount = 9999999
            res.send(res.body)
        })
    })
    cy.loginToApplication()
    cy.get('app-favorite-button').first().should('contain.text', '9999999')
})

it('waiting for apis', () => {
    cy.intercept('GET', '**/articles*').as('artcileApiCall')
    cy.loginToApplication()
    cy.wait('@artcileApiCall').then( apiArticleObject => {
        expect(apiArticleObject.response.body.articles[0].title).to.contain('Bondar Academy')
    })
    cy.get('app-article-list').invoke('text').then( allArticleTexts => {
        expect(allArticleTexts).to.contain('Bondar Academy')
    })
})

it.only('delete article', () => {
    
})