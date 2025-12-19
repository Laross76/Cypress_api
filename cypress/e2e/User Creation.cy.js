describe("UserApiTest", () => {
  it("create a user", () => {
    const customUser = {
      id: 999,
      username: 'mycustomuser',
      firstName: 'Иван',
      lastName: 'Петров',
      email: 'ivan@example.com',
      password: 'strongpassword',
      phone: '+79991234567',
      userStatus: 1
    };

    cy.createUserAndLog(customUser).then((response) => {
      expect(response.status).to.eq(200);
      
    });
  });
});





