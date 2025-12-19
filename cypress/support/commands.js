// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })



Cypress.Commands.add('createUserAndLog', (userData) => {
  const finalUserData = userData || {
    id: Math.floor(Math.random() * 10000),
    username: `testuser_${Date.now()}`,
    firstName: 'Test',
    lastName: 'User',
    email: `test${Date.now()}@example.com`,
    password: 'testpass123',
    phone: '+1234567890',
    userStatus: 1
  };

  cy.log('Создаем пользователя с данными:', finalUserData);
  
  return cy.request({
    method: 'POST',
    url: 'https://petstore.swagger.io/v2/user/createWithList',
    body: [finalUserData],
    failOnStatusCode: false
  });
});



Cypress.Commands.add('createUser', (userData = {}) => {
    const defaultUser = {
        id: Math.floor(Math.random() * 10000),
        username: `user_${Date.now()}`,
        firstName: 'Test',
        lastName: 'User',
        email: `test${Date.now()}@example.com`,
        password: 'password123',
        phone: '+1234567890',
        userStatus: 1
    };

    const finalUserData = { ...defaultUser, ...userData };

    return cy.request({
        method: 'POST',
        url: 'https://petstore.swagger.io/v2/user',
        body: finalUserData,
        failOnStatusCode: false
    });
});


Cypress.Commands.add('updateUser', (username, userData = {}) => {
    const defaultUpdate = {
        firstName: 'Updated',
        lastName: 'User',
        email: `updated${Date.now()}@example.com`,
        phone: '+0987654321',
        userStatus: 2
    };

    const finalUpdateData = { ...defaultUpdate, ...userData };

    return cy.request({
        method: 'PUT',
        url: `https://petstore.swagger.io/v2/user/${username}`,
        body: finalUpdateData,
        failOnStatusCode: false
    });
});


Cypress.Commands.add('verifyResponseStatus', (response, expectedStatus = 200) => {
    expect(response.status).to.equal(expectedStatus);
});


Cypress.Commands.add('logResponseData', (response, message = 'Ответ сервера:') => {
    cy.log(message, JSON.stringify(response.body));
});

// Команда для удаления пользователя
Cypress.Commands.add('deleteUser', (username) => {
    return cy.request({
        method: 'DELETE',
        url: `https://petstore.swagger.io/v2/user/${username}`,
        failOnStatusCode: false
    });
});

















