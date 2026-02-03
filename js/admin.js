import { getTasks, deleteTask } from './api.js';
import { onlyAdmin } from './guard.js';

// primero miramos que el que entro sea admin, sino pa fuera a vender bon-ice
onlyAdmin();

async function renderTasks() {
    const tasks = await getTasks(); // pedimos todas las tareas
    const list = document.getElementById("taskList");
    
    // actualizamos los numeritos de las tarjetas del dashboard
    document.getElementById("total").textContent = tasks.length;
    document.getElementById("completed").textContent = tasks.filter(t => t.status === "completed").length;
    document.getElementById("pending").textContent = tasks.filter(t => t.status === "pending").length;

    // llenamos la tabla con la info de cada tarea
    list.innerHTML = tasks.map(t => `
        <tr>
            <td class="ps-4">${t.title}</td>
            <td><span class="badge ${t.status === 'completed' ? 'bg-success' : 'bg-warning'}">${t.status}</span></td>
            <td>${t.priority || 'Normal'}</td>
            <td class="text-end pe-4">
                <button onclick="removeTask('${t.id}')" class="btn btn-sm btn-outline-danger">Eliminar</button>
            </td>
        </tr>
    `).join('');
}

// funcion global para que el boton de la tabla funcione
window.removeTask = async (id) => {
    if(confirm("¿seguro que quieres borrar esto?")) {
        await deleteTask(id);
        renderTasks(); // recargamos la vista
    }
};

// arrancamos la carga de datos
renderTasks();