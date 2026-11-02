# Around the U.S

Proyecto Around The U.S. full stack desarrollado con React, TypeScript, Vite, Node.js, Express y MongoDB.

Este proyecto reúne en un solo repositorio las dos mitades de la aplicación, el front end de React y la API de Express, y añade registro, inicio de sesión y rutas protegidas.

📌 Descripción del proyecto

Around The U.S. es una aplicación web que representa una red social para compartir fotografías de diferentes lugares de Estados Unidos.

# Funcionalidades implementadas

- Unión del front end y la API en un único repositorio (client/ y server/).
- Conexión del front end con la API propia de Express.
- Configuración de CORS en el servidor para permitir el origen del front end.
- Enrutamiento con React Router (BrowserRouter, Routes, Route, Navigate).
- Rutas /signup y /signin para usuarios no autenticados, y ruta / para usuarios autenticados.
- Redirecciones automáticas según el estado de la sesión.
- Componente ProtectedRoute para proteger la ruta principal.
- Componentes Login y Register con formularios controlados.
- Componente InfoTooltip que informa el resultado del registro y los errores al iniciar sesión.
- Encabezado distinto para usuarios autenticados y no autenticados.
- Registro, inicio de sesión y verificación del token mediante la API de autenticación de TripleTen.
- Peticiones de autenticación centralizadas en client/src/utils/auth.ts y ejecutadas desde App.tsx.
- Almacenamiento del token JWT en localStorage.
- Verificación del token al cargar la aplicación, sin redirigir al usuario a /signin mientras se comprueba.
- Cierre de sesión que elimina el token y devuelve la aplicación al estado de visitante.
- Revisión de seguridad del código (XSS y almacenamiento del token).

▶️ Instalación y uso

Requisitos: Node.js y MongoDB funcionando.
Importante: traer los proyecto de React y el Api de Express de los anteriores proyectos.

├── client/     ← proyecto de React
├── server/     ← API de Express

bash
npm run install:all   # instala las dependencias de client y server
npm run dev:server    # API en http://localhost:3001
npm run dev:client    # aplicación en http://localhost:3000

🚀 Tecnologías utilizadas
- React
- TypeScript
- Vite
- React Router
- Node.js
- Express
- MongoDB
- CORS
- Git
- REST API

🎯 Objetivos de aprendizaje

Integrar el front end y el back end en un solo proyecto, implementar el registro y la autenticación de usuarios con React Router, rutas protegidas y manejo de tokens JWT con localStorage, y analizar el código desde el punto de vista de la seguridad.

👨‍💻 Autor

Brayan Steven Veloza Cruz
