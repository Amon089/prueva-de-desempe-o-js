// cambiar el puerto segun se necesite
const API_URL = "http://localhost:8000/users";

// REGISTRO
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // para que no se recargue la pag sola
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // traemos los usuarios pa ver si ya existe el correo
    const res = await fetch(API_URL);
    const users = await res.json();
    if (users.find(u => u.email === email)) return alert("ese email ya esta usado bro ojo");

    // metemos el nuevo usuario a la db con rol de user por defecto
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role: "user" })
    });
    alert("Usuario creado con exito");
    window.location.href = "index.html"; // pa'tras al login
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    // aqui hay un error pero no comorendo cual es(ya funciona asdkjashdkjsahd espero)
    const res = await fetch(API_URL);
    const users = await res.json();
    // buscamos si el usuario y la clave cuadran si no paila
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) return alert("datos incorrectos, revisa manito ");

    // guardamos la sesion en el navegador para q no se borre
    localStorage.setItem("session", JSON.stringify(user));
    
    // si es admin va al dash, si no a las tareas normales
    window.location.href = (user.role === "admin") ? "dashboard.html" : "tasks.html";
  });
}