## 🏛️ Architectural Overview & Design Patterns

The Kuroshio Engine follows enterprise-grade architectural standards, strictly separating concerns into distinct layers to ensure high maintainability, testability, and scalability for the Japanese market.

### Core Architectural Principles

1. **Modular Monolith Architecture (NestJS Modules):**
   * The codebase is divided into self-contained vertical modules (e.g., `UsersModule`, `AuthModule`, and upcoming `StoresModule`, `ProductsModule`). Each module encapsulates its own Controllers, Services, Entities, and DTOs, keeping domain logic strictly isolated.

2. **Strict Request Lifecycle & Validation Pipelines:**
   * **Global ValidationPipe:** Positioned at the application root, it automatically validates incoming payloads using `class-validator`, strips unknown properties (`whitelist: true`), and transforms payloads into strongly typed DTO classes.
   * **Global ClassSerializerInterceptor:** Operating with an `excludeAll` strategy by default, it ensures that sensitive data (such as `passwordHash`) is never accidentally leaked in responses unless explicitly exposed via `@Expose()` in response DTOs.

3. **Role-Based Access Control (RBAC) Foundation:**
   * Instead of brittle boolean flags (like `isAdmin`), the system uses a scalable `UserRole` enum (`CUSTOMER`, `SUPPORT`, `MODERATOR`, `ADMIN`). 
   * Authorization is handled declaratively via custom `@Roles(...)` decorators combined with a `RolesGuard`, allowing fine-grained route protection based on operational hierarchies.

4. **Persistence & Domain Separation (TypeORM & PostgreSQL):**
   * Database entities represent the infrastructure layer (TypeORM models mapped to PostgreSQL tables), while enums, interfaces, and DTOs represent the domain and transport layers. This decouples database mechanics from HTTP contracts.

---

## 🔐 Authentication & Security Architecture

The Kuroshio Engine uses a secure, stateless authentication pipeline built with **NestJS**, **Passport.js** (`@nestjs/passport`, `passport-jwt`), **Bcrypt**, and **TypeORM**. 

### Core Authentication Workflow

1. **Credential Validation & Token Issuance (`POST /auth/login`)**
   * The client submits email and password (`LoginDto`).
   * `AuthService` fetches the user from PostgreSQL. Because `passwordHash` has `select: false` by default on the `UserEntity`, an explicit query builder retrieves the hash.
   * `bcrypt.compare` validates the credentials.
   * Upon success, `JwtService` signs a payload containing `{ sub: user.id, email: user.email, role: user.role }` using the environment's `JWT_SECRET`, issuing a Bearer token.

2. **Protected Route Interception (`GET /auth/me`)**
   * The client attaches the token in requests via the `Authorization: Bearer <TOKEN>` header.
   * Protected routes are guarded by `@UseGuards(JwtAuthGuard)`.

### How Passport Resolves Strategies & Guards

To prevent abstraction confusion when maintaining the codebase:
- **Registration:** `JwtStrategy` is declared in `AuthModule` providers, registering it under the hood within the Passport ecosystem with the string identifier `'jwt'`.
- **Interception:** `JwtAuthGuard` extends `AuthGuard('jwt')`. When a request hits a protected route, the guard tells Passport to evaluate the `'jwt'` strategy.
- **Validation & Injection:** Passport extracts and verifies the token signature against `JWT_SECRET`. If valid, it invokes `JwtStrategy.validate(payload)`, which queries PostgreSQL to ensure the user is active. Whatever `validate()` returns is automatically injected into the request object (`req.user`).

### Environment Variables

Ensure your `.env` file contains a secure cryptographic secret for token signing:

```env
JWT_SECRET=your_super_secret_cryptographic_key_here