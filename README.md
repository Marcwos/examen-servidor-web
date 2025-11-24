# 🏃‍♂️ Sistema de Inscripción a Carreras

Sistema completo para gestión de inscripciones a carreras de atletismo (maratones, 5K, 10K, etc.) con arquitectura modular usando NestJS.

## 📋 Descripción

Plataforma que permite registrar usuarios, gestionar carreras y administrar inscripciones con múltiples interfaces de comunicación: REST API, GraphQL y notificaciones en tiempo real vía WebSocket.

## 🏗️ Arquitectura

El proyecto está organizado en 4 módulos independientes:

```
ExamenServidor/
├── dominio/          # Lógica de negocio y validaciones
├── rest/             # API REST + TypeORM + SQLite
├── graphql/          # API GraphQL
└── websocket/        # Notificaciones en tiempo real
```

### 📦 Módulos

#### **Dominio** (Núcleo)
- Entidades: `Usuario`, `Carrera`, `Inscripcion`
- Validaciones de negocio puras (sin persistencia)
- Reutilizable por todos los módulos

#### **REST** - Puerto 3001
- CRUD completo para usuarios, carreras e inscripciones
- Persistencia con TypeORM + SQLite
- Endpoints especializados:
  - `GET /usuarios/correo/:correo` - Buscar por email
  - `GET /carreras/disponibles` - Carreras futuras
  - `GET /inscripciones/usuario/:id` - Inscripciones por usuario
  - `PATCH /inscripciones/:id/estado` - Cambiar estado de pago

#### **GraphQL** - Puerto 3003
- Queries y Mutations para todas las entidades
- Apollo Server + Apollo Studio
- Consultas especializadas de negocio

#### **WebSocket** - Puerto 3002
- Gateway con Socket.io para eventos en tiempo real
- Webhook intermediario con validaciones de dominio
- Flujo: `REST → Webhook → Gateway → Clientes`
- Notificaciones de create/update/delete

## 🚀 Instalación

```bash
# Instalar dependencias de cada módulo
cd dominio && npm install
cd ../rest && npm install
cd ../graphql && npm install
cd ../websocket && npm install
```

## ▶️ Ejecución

```bash
# REST API (Terminal 1)
cd rest && npm run start:dev

# GraphQL API (Terminal 2)
cd graphql && npm run start:dev

# WebSocket Server (Terminal 3)
cd websocket && npm run start:dev
```

## 🌐 Endpoints

| Módulo | Puerto | URL |
|--------|--------|-----|
| REST | 3001 | http://localhost:3001 |
| GraphQL | 3003 | http://localhost:3003/graphql |
| WebSocket | 3002 | ws://localhost:3002 |

## 🧪 Pruebas

### REST API
Usa Postman o cualquier cliente HTTP:
```bash
POST http://localhost:3001/usuarios
GET http://localhost:3001/carreras/disponibles
POST http://localhost:3001/inscripciones
```

### GraphQL
Abre Apollo Studio en `http://localhost:3003/graphql`:
```graphql
query {
  usuarios {
    id
    nombre
    correo
  }
}
```

### WebSocket
1. Abre el archivo `websocket/cliente-test.html` en tu navegador
2. Crea/actualiza registros desde REST o GraphQL
3. Observa las notificaciones en tiempo real

## 🛠️ Tecnologías

- **Framework:** NestJS
- **Base de datos:** SQLite con TypeORM
- **GraphQL:** Apollo Server
- **WebSocket:** Socket.io
- **Validación:** class-validator
- **HTTP Client:** Axios

## 📝 Entidades

### Usuario
- `nombre`, `apellido`, `correo` (único)
- `telefono`, `tipoCamisa`, `tallaCamisa`

### Carrera
- `tipoCarrera` (Maratón, 5K, 10K, etc.)
- `fechaInicio`, `fechaFinal`

### Inscripción
- Relación Usuario ↔ Carrera
- `numeroDorsal`, `metodoPago`, `estadoPago`
- Validación: no duplicar inscripciones

## 🔄 Flujo de Notificaciones

```
Usuario crea registro en REST
    ↓
REST llama a POST /webhook/notificaciones
    ↓
Webhook valida con servicios de dominio
    ↓
Gateway emite evento global via Socket.io
    ↓
Clientes conectados reciben notificación en tiempo real
```

## 📄 Licencia

Este proyecto es parte de un examen académico.
