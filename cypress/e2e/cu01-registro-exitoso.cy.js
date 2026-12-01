const DB_KEY = "ellado_dulce_v1"; // clave de localStorage donde app.js guarda las cuentas

// Usuario nuevo 
const valido = {
  nombre: "Juan",
  apellido: "Prueba",
  usuario: "juan_prueba",
  correo: "juan_prueba@correo.com",
  telefono: "61234567",
  contrasena: "Clave123",
};

// Escribe en el formulario; un campo con "" se deja vacío
function llenarFormulario(datos) {
  Object.entries(datos).forEach(([campo, valor]) => {
    if (valor !== "") cy.get(`#${campo}`).type(valor);
  });
}

function enviar() {
  cy.get("#registroForm .register-btn").click();
}

// true/false según exista una cuenta con ese usuario guardada
function cuentaExiste(usuario) {
  return cy.window().then((win) => {
    const raw = win.localStorage.getItem(DB_KEY);
    const db = raw ? JSON.parse(raw) : { usuarios: [] };
    return db.usuarios.some((u) => u.usuario === usuario);
  });
}

describe("CU-01 Registrar cliente - pruebas exitosas", () => {
  beforeEach(() => {
    cy.clearLocalStorage(); // empezar sin cuentas guardadas
    cy.visit("/registro.html");
  });

  it("CU-01.1 registra un cliente con datos válidos", () => {
    llenarFormulario(valido);
    enviar();
    cy.url().should("include", "login.html?registro=ok");
    cy.contains("Cuenta creada. Ya puedes iniciar sesión.").should("be.visible");
    cuentaExiste(valido.usuario).should("eq", true);
  });

  it("CU-01.1b no guarda la contraseña en texto plano", () => {
    llenarFormulario(valido);
    enviar();
    cy.url().should("include", "login.html"); // esperar a que termine el registro
    cy.window().then((win) => {
      expect(win.localStorage.getItem(DB_KEY)).to.not.include(valido.contrasena);
    });
  });

  it("CU-01.5 el enlace Iniciar sesión abre el acceso", () => {
    cy.contains("#registroForm a", "Iniciar sesión").click();
    cy.url().should("include", "login.html");
  });
});
