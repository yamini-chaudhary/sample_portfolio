# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio site built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4. Currently at boilerplate stage — ready for portfolio content and customization.

## Commands

- `npm run dev` — Start dev server (http://localhost:3000)
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint (uses flat config with Next.js core-web-vitals + TypeScript rules)

## Architecture

- **Next.js App Router** — All pages/layouts live in `/app/`
- **`/app/layout.tsx`** — Root layout with Geist font setup via CSS variables (`--font-geist-sans`, `--font-geist-mono`)
- **`/app/page.tsx`** — Home page
- **`/app/globals.css`** — Tailwind v4 imports + theme customization via `@theme` directive; dark mode via `prefers-color-scheme`
- **`/public/`** — Static assets (SVGs)
- **Path alias**: `@/*` maps to project root

## Key Tech Decisions

- **Tailwind CSS v4** with `@tailwindcss/postcss` plugin (not the older `tailwindcss` PostCSS plugin) — config is in `globals.css` via `@theme`, not a separate `tailwind.config` file
- **TypeScript strict mode** enabled
- **React 19** with react-jsx transform
- **ESLint 9** flat config format (`eslint.config.mjs`)
