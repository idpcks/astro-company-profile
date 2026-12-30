# syntax=docker/dockerfile:1

# ── Stage dev: dipakai compose.override.yaml (bun run dev + Compose Watch) ──
FROM oven/bun:1.4.5-alpine AS dev
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
EXPOSE 4321
CMD ["bun", "run", "dev", "--host", "0.0.0.0"]

# ── Stage build: build situs statis Astro ──
FROM oven/bun:1.4.5-alpine AS build
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

# Nilai ini dibaca astro.config.mjs saat build (site & base path).
ARG ASTRO_SITE=http://localhost:8080
ARG ASTRO_BASE=/
ENV ASTRO_SITE=${ASTRO_SITE}
ENV ASTRO_BASE=${ASTRO_BASE}

RUN bun run build

# ── Stage runtime: sajikan hasil build dengan Nginx ──
FROM nginx:1.28-alpine AS runtime
# ASTRO_BASE ikut menentukan folder di dalam document root Nginx
# ('/' → langsung html, '/rs' → html/rs).
ARG ASTRO_BASE=/
COPY --from=build /app/dist /usr/share/nginx/html${ASTRO_BASE}
EXPOSE 80
