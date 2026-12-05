# Gestión de Novedades de Papelería

Sistema web empresarial para el control, validación y cobro de colillas trocadas en puntos de venta. Esta primera fase entrega la estructura base, el modelo de datos, la seguridad JWT y las pantallas de navegación por rol.

## Stack

| Capa | Tecnologías |
|---|---|
| Backend | Java 17, Spring Boot 3.3, Spring Data JPA, Spring Security + JWT, PostgreSQL 16, Lombok |
| Frontend | React 18, Vite 6, Tailwind CSS, React Router 7, Lucide Icons |
| Infraestructura local | Docker Compose + PostgreSQL 16 |

## Estructura

```text
.
├── backend/                 # API REST Spring Boot
│   ├── src/main/java/com/empresa/colillas/
│   │   ├── auth/            # Login, perfil y DTOs de autenticación
│   │   ├── config/          # DataInitializer (datos semilla)
│   │   ├── domain/          # Entidades y enums
│   │   ├── exception/       # Manejo global de errores
│   │   ├── repository/      # Repositorios JPA
│   │   └── security/        # JWT, filtro y reglas por rol
│   └── src/main/resources/application.yml
├── frontend/                # SPA React + Vite
│   └── src/
│       ├── components/      # Layout de placeholders y guardas de ruta
│       ├── context/         # Sesión y autenticación
│       ├── layouts/         # Layout principal con barra lateral
│       ├── lib/             # Cliente API y navegación por rol
│       └── pages/           # Login, panel y módulos
├── docker-compose.yml       # PostgreSQL 16
└── README.md
```

## Requisitos

- Java 17
- Node.js 20+ y npm
- Docker Desktop con Compose (solo para el modo PostgreSQL)
- Maven es opcional: el backend incluye Maven Wrapper.

> En **Git Bash** ejecuta `./mvnw`. En **CMD o PowerShell** ejecuta `mvnw.cmd`.

## Puesta en marcha

### Opción A: PostgreSQL con Docker (oficial)

Desde la **raíz** del proyecto, no desde `backend`:

```bash
docker compose up -d
docker compose ps
```

PostgreSQL queda disponible en `localhost:5432` con:

- Base de datos: `colillas_db`
- Usuario: `colillas`
- Contraseña: `colillas123`

Para detenerla sin borrar datos: `docker compose down`. Para eliminar también el volumen: `docker compose down -v`.

### Opción B: modo demo sin Docker (H2)

Si Docker aún no está instalado, se puede levantar el backend con una base H2 local persistente. No reemplaza a PostgreSQL: es un modo de demostración para desarrollo.

```bash
cd backend
./mvnw -Pdemo spring-boot:run -Dspring-boot.run.profiles=demo
```

La base se guarda en `backend/data/` y se crea automáticamente con los datos semilla.

### 2. Backend

Con PostgreSQL ya levantado:

```bash
cd backend
./mvnw spring-boot:run          # Git Bash / macOS / Linux
mvnw.cmd spring-boot:run        # CMD / PowerShell
```

La API queda en `http://localhost:8080`. En el primer arranque Hibernate crea las tablas y `DataInitializer` inserta los datos semilla.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Abrir `http://localhost:5173`. Vite redirige `/api` hacia `http://localhost:8080` mediante proxy.

## Usuarios de prueba

Todos usan la contraseña `Colillas123*`.

| Usuario | Rol | Oficina |
|---|---|---|
| `activos` | ACTIVOS | Oficina CHAPARRAL |
| `oficina` | ADMINISTRADOR_OFICINA | Oficina CHAPARRAL |
| `monitoreo` | MONITOREO | Oficina CHAPARRAL |
| `almacen` | ALMACEN | Oficina CHAPARRAL |

Datos semilla adicionales:

- Oficina `CHAPARRAL` — "Oficina CHAPARRAL".
- Tarifa `NOMINA` + `LW_TERMICO` = `$25.00`.
- Consecutivo GA del año actual iniciando en `320` (el siguiente sería `GA-321`).
- Asesora `1106774993` — "ADRIANA PATRICIA MENDOZA", categoría `NOMINA`.

## Autenticación

```http
POST /api/auth/login
Content-Type: application/json

{ "username": "oficina", "password": "Colillas123*" }
```

Respuesta: `token`, `tokenType`, `expiresIn` y datos del usuario (rol y oficina). Las rutas protegidas requieren:

```http
Authorization: Bearer <token>
```

Perfil del usuario autenticado: `GET /api/auth/me`.

### Control de acceso por rol

| Prefijo de API | Roles permitidos |
|---|---|
| `/api/oficina/**` | ADMINISTRADOR_OFICINA |
| `/api/maestros/**` | ACTIVOS, MONITOREO |
| `/api/validacion-ia/**` | ADMINISTRADOR_OFICINA, MONITOREO, ACTIVOS |
| `/api/activos/**` | ACTIVOS, MONITOREO, ALMACEN |
| `/api/reportes/**` | ACTIVOS, MONITOREO, ALMACEN |
| `/api/monitoreo/**` | MONITOREO |
| `/api/almacen/**` | ALMACEN |

La barra lateral del frontend se construye dinámicamente a partir del rol recibido en el login.

## Módulos incluidos como placeholder

1. Maestro de Asesoras y Tarifas.
2. Nueva Novedad de Oficina.
3. Validación IA.
4. Bandeja Activos (FR-GA-136).
5. Matriz de Control.

## Compilar y verificar

```bash
# Backend: compila y ejecuta tests con H2 en memoria
cd backend
mvnw.cmd clean verify       # Windows
./mvnw clean verify         # macOS / Linux

# Frontend: build de producción
cd frontend
npm run build
```

## Variables de entorno principales

| Variable | Valor por defecto |
|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/colillas_db` |
| `DB_USERNAME` | `colillas` |
| `DB_PASSWORD` | `colillas123` |
| `DDL_AUTO` | `update` |
| `JWT_SECRET` | Secreto de desarrollo incluido en `application.yml` |
| `JWT_EXPIRATION_MS` | `28800000` (8 horas) |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` |
| `VITE_API_URL` | `/api` (usa el proxy de Vite en desarrollo) |

> En producción se debe reemplazar `JWT_SECRET`, usar credenciales seguras de base de datos y desactivar `ddl-auto=update` en favor de migraciones (Flyway/Liquibase).
