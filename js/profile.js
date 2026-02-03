// agarramos los datos del que se logueo
const user = JSON.parse(localStorage.getItem("session"));

if (!user) {
    // si no hay nadie, pos pal login de una
    window.location.href = "index.html";
} else {
    // ponemos el nombre y el correo en los textos del html
    document.getElementById("name").textContent = user.name;
    document.getElementById("email").textContent = user.email;
    
    // si existe este id en el html, tambien le metemos el nombre
    if(document.getElementById("infoName")) {
        document.getElementById("infoName").textContent = user.name;
    }

    if(document.getElementById("UserRole")) {
        document.getElementById("UserRole").textContent = user.role;
    }
}

// para cuando el usuario ya se quiera ir
document.getElementById("logoutBtn").onclick = () => {
    // borramos la sesion del navegador
    localStorage.removeItem("session");
    // y lo mandamos a la entrada
    window.location.href = "index.html";
};