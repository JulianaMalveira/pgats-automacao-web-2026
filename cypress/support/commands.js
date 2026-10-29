Cypress.Commands.add('uniqueEmail', (prefix) =>
  `${prefix}_${Date.now()}_${Cypress._.random(1000, 9999)}@teste.com`
);