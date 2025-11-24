# Módulo de Dominio - Sistema de Registro de Carreras

## Justificación

Módulo central que contiene las entidades, DTOs y servicios básicos del sistema. Permite la reutilización del modelo de datos por múltiples módulos (REST, GraphQL, WebSocket) sin duplicar código, garantizando consistencia y mantenibilidad.

## Descripción

Sistema para gestionar el registro de participantes en carreras deportivas (maratones, 5K, 10K, etc.).

## Entidades

### Usuario
- `id`, `nombre`, `apellido`, `correo` (único), `telefono`, `tipoCamisa`, `tallaCamisa`

### Carrera
- `id`, `tipoCarrera`, `fechaInicio`, `fechaFinal`

### Inscripcion
- `id`, `usuarioId` (FK), `carreraId` (FK), `fechaInscripcion`, `numeroDorsal`, `metodoPago` (opcional), `estadoPago` (pagado/pendiente/cancelado)

## Relaciones

- **Usuario (1) → (N) Inscripcion**: Un usuario puede tener múltiples inscripciones
- **Carrera (1) → (N) Inscripcion**: Una carrera puede tener múltiples participantes

## Reglas de Negocio

**A nivel de entidades:**
- Correo único por usuario
- Estado de pago por defecto: "pendiente"
- Método de pago opcional

**A nivel de servicios:**
- CRUD básico sin validaciones complejas
- Inscripciones incluyen relaciones (usuario y carrera)
- Lógica de negocio compleja se implementa en el módulo REST

## Tecnologías

- NestJS, TypeORM, SQLite3, TypeScript

## Uso

Los módulos REST, GraphQL y WebSocket importan entidades, DTOs y servicios del dominio:

```typescript
import { Usuario } from '../dominio/src/usuarios/entities/usuario.entity';
import { UsuariosService } from '../dominio/src/usuarios/usuarios.service';
```
