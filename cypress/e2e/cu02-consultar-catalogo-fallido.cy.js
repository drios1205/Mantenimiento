const DB_KEY = "ellado_dulce_v1"; // clave de localStorage donde app.js guarda el estado

// Datos de prueba
const productoDulce = {
  id: 13,
  nombre: "Brownies de Fudge",
  categoria: "Boquitas Dulces",
  precio: "B/.10.80",
  unidades: "Bandeja de 12 unidades",
  descripcion: "Brownies de chocolate de textura suave.",
};

// Marca un producto como no disponible (simulando acción de admin)
function marcarNoDisponible(id) {
  cy.window().then((win) => {
    const raw = win.localStorage.getItem(DB_KEY);
    const db = raw ? JSON.parse(raw) : { usuarios: [], registros: [], carritos: {} };
    db.noDisponibles = [id];
    win.localStorage.setItem(DB_KEY, JSON.stringify(db));
  });
}

describe("CU-02 Consultar catálogo - pruebas fallidas (casos de error)", () => {
  beforeEach(() => {
    cy.clearLocalStorage(); // empezar con disponibilidad por defecto
  });

  // CU-02.4: identificador inválido o inexistente 
  ["9999", "abc", ""].forEach((idInvalido) => {
    it(`CU-02.4 redirige a boquitas-dulces.html con id="${idInvalido}"`, () => {
      cy.visit(`/detalle-boquita.html?id=${idInvalido}`);
      cy.url().should("include", "boquitas-dulces.html");
    });
  });

  it("CU-02.5 deshabilita el enlace y muestra etiqueta cuando un producto no está disponible", () => {
    cy.visit("/boquitas-dulces.html");
    marcarNoDisponible(productoDulce.id);
    cy.reload();

    cy.contains(".cake-card", productoDulce.nombre)
      .should("have.class", "is-unavailable")
      .within(() => {
        cy.get(".unavailable-pill").should("contain", "No disponible");
        cy.get("a.catalog-product-link").should("not.exist");
        cy.get('[aria-disabled="true"]').should("exist");
      });
  });
});
