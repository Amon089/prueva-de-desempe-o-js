// sacamos la sesion que guardamos antes
const session = JSON.parse(localStorage.getItem("session"));

// si no hay sesion lo mandamos a volar al login
if (!session) location.href = "index.html";

export function onlyAdmin() {
    // si no es admin, no lo dejamos entrar al dash de admin
    if (session.role !== "admin") location.href = "tasks.html";
}

export function onlyUser() {
    // si es admin lo mandamos al dashboard principal
    if (session.role !== "user") location.href = "dashboard.html";
}