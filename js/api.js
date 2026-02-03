// esta es la direccion de donde sacamos las tareas 
//cambiar el puerto segun se necesite(se cambia aqui y ne auth.js, ambos deben de tener el mismo port)
const API_URL = "http://localhost:8000/tasks";

// funcion para traer todas las tareas de la db
export async function getTasks() {
    const res = await fetch(API_URL);
    return await res.json();
}

// esta sirve para guardar una tarea nueva
export async function createTask(task) {
    await fetch(API_URL, {
        method: "POST", // metodo para crear
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
    });
}

// y esta para borrar cuando ya no sirva la tarea
export async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE" // metodo para borrar
    });
}