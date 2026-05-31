# Proyecto CRUD Burger King

## Descripcion

Sistema web academico para gestionar productos y combos del menu Burger King.
Incluye un backend RESTful con Node.js, Express, MongoDB y Mongoose, ademas de
un frontend en HTML, CSS, JavaScript y Bootstrap.

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- HTML
- CSS
- JavaScript
- Bootstrap
- Fetch API
- DOM

## Estructura principal

```txt
backend-burgerking/
|-- config/
|   `-- database.js
|-- controllers/
|   `-- burgerking.controllers.js
|-- models/
|   `-- burgerking.model.js
|-- routes/
|   |-- burgerking.routes.js
|   `-- index.routes.js
|-- public/
|   |-- index.html
|   |-- css/
|   |   `-- styles.css
|   `-- js/
|       `-- app.js
|-- app.js
|-- server.js
|-- package.json
`-- README.md
```

## Instalacion

```bash
npm install
```

## Ejecucion

```bash
npm start
```

Servidor local:

```txt
http://localhost:3000
```

API:

```txt
http://localhost:3000/api/burgerking
```

## Variables de entorno

El archivo `.env` debe existir en la raiz del proyecto y contener la
configuracion del puerto y de MongoDB:

```env
PORT=3000
MONGO_URI=tu_cadena_de_conexion
```

El proyecto usa `process.env.MONGO_URI` desde `config/database.js`.

## Backend

El backend esta organizado en capas:

- `config/database.js`: conecta a MongoDB con Mongoose usando `.env`.
- `models/burgerking.model.js`: define el esquema de productos del menu.
- `controllers/burgerking.controllers.js`: contiene la logica CRUD.
- `routes/burgerking.routes.js`: define las rutas REST del recurso.
- `routes/index.routes.js`: agrupa las rutas bajo `/api`.
- `app.js`: configura Express, JSON, CORS, rutas y frontend estatico.
- `server.js`: carga variables de entorno, conecta MongoDB e inicia el servidor.

## Rutas de la API

| Metodo | Ruta | Descripcion |
| --- | --- | --- |
| GET | `/api` | Verifica que la API funciona |
| GET | `/api/burgerking` | Obtiene todos los productos |
| GET | `/api/burgerking/:id` | Obtiene un producto por ID |
| POST | `/api/burgerking` | Crea un nuevo producto |
| PUT | `/api/burgerking/:id` | Actualiza un producto |
| DELETE | `/api/burgerking/:id` | Elimina un producto |

## Frontend

El frontend esta dentro de `public/` y se sirve desde Express en:

```txt
http://localhost:3000
```

Funcionalidades:

- Listar productos desde la API.
- Crear nuevos productos.
- Editar productos existentes.
- Eliminar productos.
- Buscar productos cargados.
- Mostrar mensajes de exito y error.
- Manipular el DOM dinamicamente.
- Consumir la API con `fetch` y `async/await`.
- Usar Bootstrap mediante CDN para navbar, grid, cards, formulario, badges,
  botones y alertas.

## Pruebas CRUD

Operaciones verificadas:

- POST para crear registros.
- GET para listar registros.
- GET por ID para consultar un registro.
- PUT para actualizar un registro.
- DELETE para eliminar un registro.

## Entrega

El proyecto incluye backend, frontend, documentacion, conexion a MongoDB y
CRUD completo listo para ejecutar localmente, subir a GitHub o comprimir en ZIP.
