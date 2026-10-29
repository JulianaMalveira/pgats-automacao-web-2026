Cypress.Commands.add('uniqueEmail', (prefix) => {
  const email = `${prefix}_${Date.now()}_${Cypress._.random(1000, 9999)}@teste.com`;
  return cy.wrap(email);
});