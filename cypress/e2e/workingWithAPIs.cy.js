/// <reference types="cypress" />

it('first test', () => {
    cy.intercept('GET', '**/tags', { fixture: 'tags.json' })
    cy.intercept('GET', '**/articles*', { fixture: 'articles.json' })
    cy.loginToApplication()
})

it.only('modify api response', () => {
    cy.intercept('GET', '**/articles*', { fixture: 'articles.json' })
    cy.loginToApplication()
})