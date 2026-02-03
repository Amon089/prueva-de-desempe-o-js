# CRUDZASO - Task Management System
Descripción General:
Es una plataforma web diseñada para la gestión integral de tareas académicas. La aplicación permite a los estudiantes organizar sus deberes diarios mientras ofrece a los administradores una visión global del rendimiento y la actividad del sistema mediante un panel de control especializado.

El sistema separa las experiencias de usuario mediante un motor de autenticación que distingue entre roles, asegurando que cada persona acceda únicamente a las herramientas que le corresponden según su perfil.

### Requisitos Previos
Para ejecutar este proyecto de forma local, es necesario contar con las siguientes herramientas:

- Node.js: Entorno de ejecución para JavaScript.

- JSON Server: Herramienta necesaria para simular la base de datos API REST.

- Instalación: npm install -g json-server

### Bash

- json-server --watch db.json
- son-server --watch db.json --port [número] (solo en caso de tener que cambiar el puerto)


Abrir la Aplicación: Inicia el archivo index.html en tu navegador preferido (se recomienda usar la extensión Live Server en VS Code para evitar problemas de CORS con los módulos de JavaScript).

Credenciales de Acceso
El sistema cuenta con usuarios pre-cargados en la base de datos para facilitar las pruebas iniciales:

- Acceso Administrador (Admin)
- Correo: x@hotmail.com
- Contraseña: 1234

- Acceso usuario (User)
- Correo: nn@nn.com 
- Contraseña: 1234

Permisos: Gestión de tareas personales y visualización de perfil.

Tecnologías Utilizadas
Frontend: HTML, CSS, Tailwind CSS y Bootstrap.

Lógica: JavaScript con arquitectura de módulos.


Persistencia: LocalStorage para manejo de sesiones y JSON Server para el almacenamiento de datos.

## Coder
- Camilo Florez Moreno
- CC: 1000899454
- Clan: Turing
- TL: Antony Martinez
- Jornada: Tarde(2-10pm)
- Cede: Medellin