# CRUD en Ionic Framework con conexión a una API REST en Node.js

Aplicación CRUD (Create, Read, Update, Delete) de gestión de usuarios desarrollada con Ionic Framework y Angular, conectada a una API REST en Node.js con base de datos SQLite.

## 🚀 Características

- ✅ Listar usuarios
- ✅ Agregar nuevos usuarios
- ✅ Editar usuarios existentes
- ✅ Eliminar usuarios
- ✅ Validaciones de formularios
- ✅ Alertas de confirmación
- ✅ Interfaz responsive con Ionic

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- npm (v6 o superior)
- Ionic CLI (`npm install -g @ionic/cli`)

## 🛠️ Instalación

### Backend (API REST)

1. Navega a la carpeta del servidor:
```bash
cd Server
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor:
```bash
node servidor.js
```

El servidor se ejecutará en `http://localhost:3000`

### Frontend (Ionic App)

1. Navega a la carpeta de la aplicación:
```bash
cd crud
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia la aplicación:
```bash
ionic serve
```

La aplicación se abrirá en `http://localhost:8100`

## 🏗️ Estructura del Proyecto

```
crudUsuarios/
├── Server/                 # Backend API REST
│   ├── servidor.js        # Servidor Express con endpoints
│   ├── package.json       # Dependencias del backend
│   └── usuarios.db        # Base de datos SQLite
│
└── crud/                  # Frontend Ionic/Angular
    ├── src/
    │   ├── app/
    │   │   ├── home/      # Componente principal del CRUD
    │   │   └── usuarios.ts # Servicio HTTP para la API
    │   └── main.ts
    └── package.json       # Dependencias del frontend
```

## 🔌 API Endpoints

- `GET /usuarios` - Obtener todos los usuarios
- `GET /agregar?nombre=X&usuario=Y&contrasena=Z` - Agregar usuario
- `GET /editar?id=X&nombre=Y&usuario=Z&contrasena=W` - Editar usuario
- `GET /eliminar?id=X` - Eliminar usuario

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- Sequelize (ORM)
- SQLite3
- CORS

### Frontend
- Ionic Framework 8
- Angular 18
- TypeScript
- RxJS

## 📱 Funcionalidades de la Aplicación

1. **Formulario de Usuario**: Validaciones en tiempo real para nombre, usuario y contraseña
2. **Lista de Usuarios**: Visualización de todos los usuarios con opciones de editar/eliminar
3. **Edición Inline**: Al hacer clic en editar, el formulario se llena con los datos del usuario
4. **Confirmación de Eliminación**: Diálogo de confirmación antes de eliminar un usuario
5. **Alertas**: Notificaciones de éxito o error en cada operación

## 👨‍💻 Autor

Leonardo Murataya

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.
