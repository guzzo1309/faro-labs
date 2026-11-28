# Faro Labs

Monorepo para el sitio web y el backend de Faro Labs. La arquitectura deja espacio para sumar una app móvil más adelante, sin incluirla en el alcance actual.

```text
apps/
  backend/   API NestJS
  web/       React + Vite
packages/
  contracts/ Tipos compartidos entre aplicaciones
  theme/     Tokens visuales compartidos por las interfaces
```

Bun y Turborepo coordinan los paquetes; `bun dev` muestra los procesos en la TUI de Turborepo.

## Requisitos

- Bun 1.4.5 o superior
- Node.js 22.13 o superior

## Instalar y levantar

```bash
bun install
bun dev
```

También se pueden iniciar por separado con `bun run web` y `bun run backend`. La web usa el puerto 5173 y reenvía `/api` al backend en el puerto 3002.
