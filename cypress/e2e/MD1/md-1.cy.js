describe("MD 1", () => {
  beforeEach(() => {
    cy.visit("https://demoqa.com/selectable");
  });

  it("Select multiple grid items and validate selection", () => {
    // Click "Grid" tab
    cy.contains("Grid").click();
    // Click on reqired grids
    cy.contains(".list-group-item", "Two").click();
    cy.contains(".list-group-item", "Four").click();
    cy.contains(".list-group-item", "Six").click();
    cy.contains(".list-group-item", "Eight").click();
    // Check if grid has class active
    cy.contains(".list-group-item", "Two").should("have.class", "active");
    cy.contains(".list-group-item", "Four").should("have.class", "active");
    cy.contains(".list-group-item", "Six").should("have.class", "active");
    cy.contains(".list-group-item", "Eight").should("have.class", "active");
    // Check if grid has not class active
    cy.contains(".list-group-item", "One").should("not.have.class", "active");
    cy.contains(".list-group-item", "Three").should("not.have.class", "active");
    cy.contains(".list-group-item", "Five").should("not.have.class", "active");
    cy.contains(".list-group-item", "Seven").should("not.have.class", "active");
    cy.contains(".list-group-item", "Nine").should("not.have.class", "active");
  });
});
