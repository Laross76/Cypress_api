describe("deletingUserApiTest", () => {
    it("create and delete a user", () => {
        const username = `user_${Date.now()}`;
        
        
        cy.createUser({
            username: username,
            firstName: 'Test',
            lastName: 'User',
            email: `${username}@example.com`,
            password: 'test123'
        }).then((createResponse) => {
            expect(createResponse.status).to.equal(200);
            cy.log('Пользователь создан');
            
            
            cy.request({
                method: 'DELETE',
                url: `https://petstore.swagger.io/v2/user/${username}`,
                failOnStatusCode: false
            }).then((deleteResponse) => {
                expect(deleteResponse.status).to.equal(200);
                expect(deleteResponse.body.message).to.equal(username);
                cy.log('Пользователь удален');
            });
        });
    });
});



