# 📋 API de Tareas

API RESTful para gestión de tareas con autenticación JWT desarrollada en Node.js con Express.

## 📑 Tabla de Contenidos

- [Descripción](#descripción)
- [Tecnologías](#tecnologías)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Endpoints](#endpoints)
  - [Autenticación](#autenticación)
  - [Tareas](#tareas)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Capturas de Pantalla](#capturas-de-pantalla)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Manejo de Errores](#manejo-de-errores)

---

## 📝 Descripción

Esta API permite gestionar tareas de manera segura mediante autenticación con tokens JWT. Los usuarios pueden registrarse, iniciar sesión y realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre sus tareas.

---

## 🛠️ Tecnologías

| Tecnología | Versión | Descripción |
|------------|---------|-------------|
| Node.js | - | Entorno de ejecución JavaScript |
| Express | 5.2.1 | Framework web para Node.js |
| bcryptjs | 3.0.3 | Encriptación de contraseñas |
| jsonwebtoken | 9.0.3 | Generación y verificación de tokens JWT |
| body-parser | 2.2.2 | Middleware para parsear JSON |
| nodemon | 3.1.11 | Reinicio automático en desarrollo |

---

## 📦 Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Iniciar el servidor:**

   - **Modo producción:**
   ```bash
   npm start
   ```

   - **Modo desarrollo (con nodemon):**
   ```bash
   npm run dev
   ```

3. **El servidor estará disponible en:**
```
http://localhost:3000
```

---

## ⚙️ Configuración

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `PORT` | 3000 | Puerto del servidor |
| `SECRET` | "secreto_super_seguro" | Clave secreta para JWT |

> ⚠️ **Nota de seguridad:** En producción, cambia el valor de `SECRET` por una clave segura y usa variables de entorno.

---

## 🔗 Endpoints

### Base URL
```
http://localhost:3000
```

### Ruta Principal

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/` | Verificar que la API está funcionando | ❌ No |

**Respuesta exitosa:**
```
API de Tareas funcionando
```

---

### 🔐 Autenticación

#### Registro de Usuario

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/register` | Registrar un nuevo usuario | ❌ No |

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "usuario": "nombre_usuario",
  "password": "contraseña_segura"
}
```

**Respuestas:**

| Código | Descripción | Respuesta |
|--------|-------------|-----------|
| 200 | Registro exitoso | `{ "mensaje": "Usuario registrado" }` |
| 400 | Usuario ya existe | `{ "mensaje": "Usuario ya existe" }` |

---

#### Inicio de Sesión

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/login` | Iniciar sesión y obtener token | ❌ No |

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "usuario": "nombre_usuario",
  "password": "contraseña_segura"
}
```

**Respuestas:**

| Código | Descripción | Respuesta |
|--------|-------------|-----------|
| 200 | Login exitoso | `{ "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..." }` |
| 400 | Usuario no encontrado | `{ "mensaje": "Usuario no encontrado" }` |
| 401 | Contraseña incorrecta | `{ "mensaje": "Contraseña incorrecta" }` |

---

### 📝 Tareas

> ⚠️ **Importante:** Todos los endpoints de tareas requieren autenticación. Incluye el token JWT en el header `Authorization`.

**Header de autenticación:**
```
Authorization: <tu_token_jwt>
```

---

#### Obtener Todas las Tareas

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/tareas` | Obtener lista de todas las tareas | ✅ Sí |

**Headers:**
```
Authorization: <tu_token_jwt>
```

**Respuesta exitosa (200):**
```json
[
  {
    "id": 1738856400000,
    "titulo": "Mi primera tarea",
    "descripcion": "Descripción de la tarea"
  },
  {
    "id": 1738856500000,
    "titulo": "Segunda tarea",
    "descripcion": "Otra descripción"
  }
]
```

---

#### Crear Nueva Tarea

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/tareas` | Crear una nueva tarea | ✅ Sí |

**Headers:**
```
Content-Type: application/json
Authorization: <tu_token_jwt>
```

**Body (JSON):**
```json
{
  "titulo": "Título de la tarea",
  "descripcion": "Descripción detallada de la tarea"
}
```

**Respuestas:**

| Código | Descripción | Respuesta |
|--------|-------------|-----------|
| 201 | Tarea creada | `{ "id": 1738856400000, "titulo": "...", "descripcion": "..." }` |
| 400 | Faltan datos | `{ "mensaje": "Faltan datos" }` |
| 403 | Sin token | `{ "mensaje": "Token requerido" }` |
| 401 | Token inválido | `{ "mensaje": "Token inválido" }` |

---

#### Actualizar Tarea

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| PUT | `/tareas/:id` | Actualizar una tarea existente | ✅ Sí |

**Parámetros de URL:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | number | ID único de la tarea |

**Headers:**
```
Content-Type: application/json
Authorization: <tu_token_jwt>
```

**Body (JSON):**
```json
{
  "titulo": "Título actualizado",
  "descripcion": "Descripción actualizada"
}
```

**Respuestas:**

| Código | Descripción | Respuesta |
|--------|-------------|-----------|
| 200 | Tarea actualizada | `{ "id": 1738856400000, "titulo": "...", "descripcion": "..." }` |
| 404 | Tarea no encontrada | `{ "mensaje": "Tarea no encontrada" }` |
| 403 | Sin token | `{ "mensaje": "Token requerido" }` |
| 401 | Token inválido | `{ "mensaje": "Token inválido" }` |

---

#### Eliminar Tarea

| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| DELETE | `/tareas/:id` | Eliminar una tarea | ✅ Sí |

**Parámetros de URL:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `id` | number | ID único de la tarea |

**Headers:**
```
Authorization: <tu_token_jwt>
```

**Respuestas:**

| Código | Descripción | Respuesta |
|--------|-------------|-----------|
| 200 | Tarea eliminada | `{ "mensaje": "Tarea eliminada" }` |
| 403 | Sin token | `{ "mensaje": "Token requerido" }` |
| 401 | Token inválido | `{ "mensaje": "Token inválido" }` |

---

## 💡 Ejemplos de Uso

### Usando cURL

**1. Registrar usuario:**
```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"usuario": "carlos", "password": "miPassword123"}'
```

**2. Iniciar sesión:**
```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"usuario": "carlos", "password": "miPassword123"}'
```

**3. Obtener tareas:**
```bash
curl -X GET http://localhost:3000/tareas \
  -H "Authorization: <tu_token_jwt>"
```

**4. Crear tarea:**
```bash
curl -X POST http://localhost:3000/tareas \
  -H "Content-Type: application/json" \
  -H "Authorization: <tu_token_jwt>" \
  -d '{"titulo": "Comprar leche", "descripcion": "Ir al supermercado"}'
```

**5. Actualizar tarea:**
```bash
curl -X PUT http://localhost:3000/tareas/1738856400000 \
  -H "Content-Type: application/json" \
  -H "Authorization: <tu_token_jwt>" \
  -d '{"titulo": "Comprar pan", "descripcion": "Ir a la panadería"}'
```

**6. Eliminar tarea:**
```bash
curl -X DELETE http://localhost:3000/tareas/1738856400000 \
  -H "Authorization: <tu_token_jwt>"
```

---

## 📸 Capturas de Pantalla

### Registro de Usuario
![Registro de Usuario](images/Register.jpeg)

---

### Inicio de Sesión
![Inicio de Sesión](images/login.jpeg)

---

### Obtener Tareas
![Obtener Tareas](images/get.jpeg)

---

### Crear Tarea
![Crear Tarea](images/post.png)

---

### Actualizar Tarea
![Actualizar Tarea](images/put.jpeg)

---

### Eliminar Tarea
![Eliminar Tarea](images/delete.jpeg)

---

## 📁 Estructura del Proyecto

```
api-tareas/
├── 📄 server.js          # Archivo principal del servidor
├── 📄 package.json       # Dependencias y scripts
├── 📄 package-lock.json  # Lock de dependencias
├── 📄 tareas.json        # Base de datos de tareas (JSON)
├── 📄 usuarios.json      # Base de datos de usuarios (JSON)
├── 📄 readme.md          # Documentación
└── 📁 screenshots/       # Carpeta para capturas de pantalla
    ├── register.png
    ├── login.png
    ├── get-tareas.png
    ├── create-tarea.png
    ├── update-tarea.png
    ├── delete-tarea.png
    └── auth-error.png
```

---

## ⚠️ Manejo de Errores

La API maneja los siguientes tipos de errores:

| Código | Tipo | Descripción |
|--------|------|-------------|
| 400 | Bad Request | Datos faltantes o usuario ya existe |
| 401 | Unauthorized | Token inválido o contraseña incorrecta |
| 403 | Forbidden | Token no proporcionado |
| 404 | Not Found | Tarea no encontrada |
| 500 | Internal Server Error | Error interno del servidor |

**Formato de respuesta de error:**
```json
{
  "mensaje": "Descripción del error"
}
```

---

## 🔒 Seguridad

- Las contraseñas se encriptan usando **bcryptjs** con un factor de costo de 10
- La autenticación se realiza mediante **tokens JWT**
- Los endpoints de tareas están protegidos por middleware de autenticación

--- 