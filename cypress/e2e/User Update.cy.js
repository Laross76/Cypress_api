describe("UpdateApiTest", () => {
    it("updating user data", () => {
        const username = 'testuser';
        
        cy.createUser({
            username: username,
            firstName: 'John',
            lastName: 'Doe'
        }).then((createResponse) => {
            
            cy.verifyResponseStatus(createResponse, 200);
            cy.logResponseData(createResponse, 'Пользователь создан:');
            
            
            cy.updateUser(username, {
                firstName: 'Jane',
                lastName: 'Smith',
                email: 'jane.smith@example.com'
            }).then((updateResponse) => {
                
                cy.verifyResponseStatus(updateResponse, 200);
                cy.logResponseData(updateResponse, 'Пользователь обновлен:');
                
                
                expect(updateResponse.body.code).to.equal(200);
                expect(updateResponse.body.type).to.equal('unknown');
                
                cy.log('Тест завершен успешно!');
            });
        });
    });
});
















