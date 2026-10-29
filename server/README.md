# Tripleten web_project_around_express

Alrededor de los EE. UU. – API REST con Express, MongoDB y TypeScript.

Servidor back end del proyecto Around, desarrollado con Node.js, Express y TypeScript. La API permite gestionar usuarios y tarjetas mediante una base de datos MongoDB conectada con Mongoose, reemplazando los archivos JSON utilizados en el sprint anterior.

# Tecnologías utilizadas

- Node.js: entorno de ejecución de JavaScript.
- Express 5: framework para crear el servidor y gestionar las rutas de la API.
- TypeScript: lenguaje que añade tipado estático a JavaScript.
- MongoDB: base de datos para almacenar usuarios y tarjetas.
- Mongoose: herramienta para definir modelos, validar datos e interactuar con MongoDB.
- ESLint y Prettier: herramientas para revisar y mantener la calidad y el formato del código.
- EditorConfig: configuración compartida para mantener un estilo de edición consistente.

# Funcionalidades

La API permite realizar las siguientes operaciones:

- Usuarios
- GET /users: obtener todos los usuarios.
- GET /users/me: obtener el usuario actual.
- GET /users/:id: obtener un usuario por su identificador.
- POST /users: crear un usuario.
- PATCH /users/me: actualizar el perfil.
- PATCH /users/me/avatar: actualizar el avatar.

# Tarjetas

- GET /cards: obtener todas las tarjetas.
- POST /cards: crear una tarjeta.
- DELETE /cards/:id: eliminar una tarjeta.
- PUT /cards/:id/likes: dar like a una tarjeta.
- DELETE /cards/:id/likes: quitar el like de una tarjeta.

También incluye validación de datos y URL, prevención de likes duplicados, cálculo del campo isLiked y manejo centralizado de errores HTTP, como 400, 404 y 500.

# Instalación y ejecución

Requisitos: Node.js instalado y MongoDB ejecutándose localmente.

npm install
npm run dev

El servidor se ejecuta en http://localhost:3000 y utiliza la base de datos aroundb.

# Scripts y comprobaciones

npm run dev: inicia el servidor en modo desarrollo.

npx eslint src: revisa el código con ESLint.

npx tsc --noEmit: comprueba los tipos de TypeScript sin generar archivos.

# Aprendizajes

Durante el desarrollo de este proyecto se practican los siguientes conceptos:

- Creación y configuración de un servidor con Node.js y Express.
- Uso de TypeScript en una aplicación backend.
- Creación de rutas, controladores y middleware.
- Conexión a MongoDB y gestión de datos con Mongoose.
- Definición de modelos y validación de datos.
- Operaciones CRUD para usuarios y tarjetas.
- Gestión de likes y referencias entre documentos.
- Manejo de errores y códigos de estado HTTP.
- Organización modular de una aplicación backend.
- Uso de ESLint y TypeScript para comprobar la calidad del código.

# Autor

BRAYAN STEVEN VELOZA CRUZ