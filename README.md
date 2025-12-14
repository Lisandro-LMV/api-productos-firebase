# Proyecto Final API

API REST para gestionar productos de un catálogo, permitiendo crear, leer, actualizar y eliminar información de manera segura.

## Tecnologías

- Node.js
- Express
- Firebase
- JSON Web Tokens (JWT)
- dotenv

## Instalación

1. Asegurarse de tener Node.js instalado.
2. Instalar las dependencias:
```bash
npm install
```
3. Configurar variables de entorno en un archivo `.env`.

## Uso

- Iniciar servidor:
```bash
npm start
```
- Acceder a la API en: `http://localhost:3000`

## Endpoints principales

- `POST /productos` → Crear producto  
- `GET /productos` → Listar productos  
- `PUT /productos/:id` → Actualizar producto  
- `DELETE /productos/:id` → Eliminar producto  

## Pruebas de la API

Se puede probar la API usando Postman u otra herramienta similar.  
- Importar los endpoints en Postman.  
- Enviar solicitudes HTTP a `http://localhost:3000` según los endpoints definidos

## Autor

Lisandro Molina Viamonte
