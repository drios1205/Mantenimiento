const DB_KEY = "ellado_dulce_v1"; // clave de localStorage donde app.js guarda el estado
const SESSION_KEY = "ellado_sesion"; // clave de sessionStorage para la sesión activa
const DEMO_CLIENT_ID = "demo-cliente"; // cuenta cliente demo incluida en app.js

// Producto de prueba 
const productoPedido = {
  id: 15,
  nombre: "Mini Empanaditas",
  precio: 30,
  precioTexto: "B/.30.00",
  itbmsTexto: "B/.2.10",
  totalTexto: "B/.32.10",
};

// Inicia sesión como cliente demo en el navegador actual
function iniciarSesionClienteDemo(rutaDestino) {
  cy.window().then((win) => {
    win.sessionStorage.setItem(SESSION_KEY, DEMO_CLIENT_ID);
  });
  if (rutaDestino) {
    cy.visit(rutaDestino);
  } else {
    cy.reload();
  }
}

// Lee los ítems del carrito del cliente demo en localStorage
function obtenerCarritoCliente() {
  return cy.window().then((win) => {
    const raw = win.localStorage.getItem(DB_KEY);
    const db = raw ? JSON.parse(raw) : { carritos: {} };
    return db.carritos?.[DEMO_CLIENT_ID] || [];
  });
}

describe("CU-03 Realizar pedido - pruebas fallidas (acciones bloqueadas)", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
    cy.window().then((win) => win.sessionStorage.clear());
  });

  it("CU-03.3 redirige a login cuando se intenta agregar sin sesión activa", () => {
    cy.visit(`/detalle-boquita.html?id=${productoPedido.id}`);
    cy.get(".signin-notice").should("contain", "inicia sesión");

    cy.get("#btnAgregarCarrito").click();
    cy.url().should("include", "login.html");
    cy.url().should("include", "reason=compra");
  });

  it("CU-03.4 impide continuar al pago cuando el carrito está vacío", () => {
    cy.visit("/pantalla-de-carrito.html");
    cy.url().should("include", "login.html");

    iniciarSesionClienteDemo("/pantalla-de-carrito.html");

    cy.url().should("include", "pantalla-de-carrito.html");
    cy.get("#emptyCartMessage").should("be.visible");
    cy.get("#checkoutBtn").should("be.disabled");
    obtenerCarritoCliente().should("have.length", 0);
  });
});
