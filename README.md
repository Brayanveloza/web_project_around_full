# Around the U.S

Proyecto Around The U.S. full stack desarrollado con React, TypeScript, Vite, Node.js, Express y MongoDB.

Este proyecto completa la aplicación: ahora tiene cuentas propias, datos que le pertenecen a cada persona y una dirección pública en internet. El registro y el inicio de sesión ya no dependen de la API de TripleTen, sino de la API propia de Express.

📌 Descripción del proyecto

Around The U.S. es una aplicación web que representa una red social para compartir fotografías de diferentes lugares de Estados Unidos. Cada persona se registra con su correo y su contraseña, y solo puede ver y modificar sus propios datos.

🌐 Despliegue

- Front end: https://web-project-around-full-theta.vercel.app
- API: https://web-project-around-full-g4ua.vercel.app

# Funcionalidades implementadas

## Autenticación en el servidor propio

- Campos email (único) y password en el esquema de usuario, con valores por defecto para name, about y avatar.
- Controlador createUser con validación de campos obligatorios y de longitud mínima de la contraseña (8 caracteres).
- Contraseñas guardadas como hash con bcrypt; el hash nunca sale en una respuesta.
- Respuesta 409 cuando el correo ya está registrado.
- Controlador login con respuesta 401 genérica, igual para correo inexistente y contraseña incorrecta.
- Token JWT firmado con una clave secreta guardada en variables de entorno, con vigencia de una semana.
- Rutas abiertas POST /signup y POST /signin.
- Middleware de autenticación que valida el encabezado Authorization (Bearer) y responde 401 si el token falta, es inválido o expiró.
- Eliminación del middleware temporal con el usuario fijo.

## Autorización y defensas

- Cada tarjeta tiene un dueño: GET /cards devuelve solo las tarjetas de quien la pide, de la más reciente a la más antigua.
- Antes de borrar una tarjeta o cambiar sus "me gusta", se comprueba que exista (404) y que sea de quien lo pide (403).
- Los controladores nombran los campos que devuelven, sin exponer el hash de la contraseña.
- El correo solo lo ve su dueño; de las demás personas se muestran nombre, descripción y avatar.
- Limitadores de peticiones independientes para /signin y /signup.

## Conexión del front end

- Registro e inicio de sesión conectados a la API propia, sin depender de servicios externos.
- Token enviado en el encabezado Authorization en cada llamada a la API (salvo registro e inicio de sesión).
- Un solo tipo de dato para la persona y una sola fuente de verdad para su perfil.
- Verificación del token al cargar la página con GET /users/me, que a la vez trae el perfil.
- Cierre de sesión que elimina el token y limpia el perfil.
- Dirección de la API leída desde una variable de entorno (VITE_API_URL).

## Despliegue

- Variables de entorno para la cadena de conexión, el puerto, el origen del front end y la clave secreta, con archivos .env.example.
- Límite del grupo de conexiones de Mongoose (maxPoolSize) y conexión reutilizable para entornos serverless.
- Configuración trust proxy para la plataforma.
- Ruta de estado GET /health.
- Archivo vercel.json en el cliente para que las rutas sobrevivan a una recarga.
- Base de datos en la nube con MongoDB Atlas.
- Front end y back end desplegados como dos proyectos de Vercel desde el mismo repositorio.

▶️ Instalación y uso

Requisitos: Node.js y MongoDB funcionando (local o en Atlas).

├── client/     ← proyecto de React
├── server/     ← API de Express

bash
npm run install:all   # instala las dependencias de client y server
npm run dev:server    # API en http://localhost:3001
npm run dev:client    # aplicación en http://localhost:3000

🔑 Variables de entorno

Servidor (server/.env, ver server/.env.example):

- JWT_SECRET
- MONGODB_URI
- PORT
- CLIENT_ORIGIN

Cliente (client/.env, ver client/.env.example):

- VITE_API_URL

🚀 Tecnologías utilizadas
- React
- TypeScript
- Vite
- React Router
- Node.js
- Express
- MongoDB y Mongoose
- MongoDB Atlas
- JWT (jsonwebtoken)
- bcrypt
- express-rate-limit
- CORS
- Vercel
- Git
- REST API

🎯 Objetivos de aprendizaje

Implementar la autenticación y la autorización en un servidor propio, proteger los datos de cada usuario, añadir defensas contra el abuso de las rutas y desplegar una aplicación full stack en la nube con variables de entorno y una base de datos alojada en Atlas.

👨‍💻 Autor

Brayan Steven Veloza Cruz