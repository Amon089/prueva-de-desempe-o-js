import { getTasks, createTask, deleteTask } from './api.js';

// revisamos que este logueado sino pal index
const user = JSON.parse(localStorage.getItem("session"));
if (!user) window.location.href = "index.html";

async function loadMyTasks() {
    const tasks = await getTasks();
    // solo filtramos las tareas que le pertenecen a este id de usuario
    const myTasks = tasks.filter(t => t.userId === user.id);
    const list = document.getElementById("taskList");
    
    // pintamos las filas en la tabla con un map
    // toco usar emojis por que no fui capaz de poner la imagen y quedara bonito ;-; 
    list.innerHTML = myTasks.map(t => `
        <tr class="border-t">
            <td class="p-3">${t.title}</td>
            <td><span class="px-2 py-1 bg-orange-100 text-orange-600 rounded-full text-xs">${t.status}</span></td>
            <td><button onclick="remove('${t.id}')">🗑️ borrar</button></td> 
            </tr>
            `).join('');
}

// para crear una tarea nueva
document.getElementById("taskForm").onsubmit = async (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    // le mandamos el titulo y el id del usuario q la crea
    await createTask({ title, status: "pending", userId: user.id });
    document.getElementById("title").value = ""; // limpiamos el input
    loadMyTasks(); // recargamos la lista
};

// funcion global para borrar
window.remove = async (id) => {
    await deleteTask(id);
    loadMyTasks(); // actualizamos pa q se vea el cambio
};

loadMyTasks(); // que carge todo al iniciar