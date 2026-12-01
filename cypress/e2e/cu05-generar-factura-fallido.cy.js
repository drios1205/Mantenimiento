const SESSION_KEY = "ellado_sesion"; // clave de sessionStorage para la sesión activa
const DEMO_CLIENT_ID = "demo-cliente"; // cuenta cliente demo incluida en app.js

describe("CU-05 Generar factura - prueba fallida (acceso bloqueado)", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
    cy.window().then((win) => win.sessionStorage.clear());
  });

  it("CU-05.3 impide acceder a la facturación sin un pedido confirmado", () => {
    cy.visit("/boquitas-dulces.html");
    cy.window().then((win) => {
      win.sessionStorage.setItem(SESSION_KEY, DEMO_CLIENT_ID);
    });

    cy.visit("/pago.html");
    cy.url().should("include", "index.html");
    cy.get("#vistaFactura").should("not.exist");
  });
});
