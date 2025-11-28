describe("首页", () => {
  it("renders the hero message", () => {
    cy.visit("/");
    cy.contains("h1", "Vue 3 开发环境").should("be.visible");
  });
});





