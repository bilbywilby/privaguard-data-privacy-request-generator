# Cloudflare Workers Full-Stack Chat Demo

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/privaguard-data-privacy-request-generator)

A production-ready full-stack chat application built on Cloudflare Workers, featuring a React frontend with shadcn/ui, powered by Durable Objects for scalable, real-time entity storage (Users, Chats, Messages). Demonstrates CRUD operations, pagination, and seamless deployment.

## ✨ Key Features

- **Serverless Backend**: Hono-based API with Durable Objects for Users, ChatBoards, and real-time messaging.
- **Modern React Frontend**: Vite + React 18 + React Router + TanStack Query for data fetching/mutations.
- **Beautiful UI**: shadcn/ui components, Tailwind CSS with custom animations and themes (light/dark).
- **Scalable Storage**: Global Durable Object acting as multi-tenant KV-like storage with indexes for listing.
- **Type-Safe**: Full TypeScript end-to-end, shared types between frontend/worker.
- **Development Ready**: Hot reload, error reporting, theme toggle, sidebar layout.
- **Production Optimized**: ES modules, code splitting, Cloudflare Pages/Assets integration.
- **Demo Data**: Seeded with mock users/chats/messages on first request.

## 🛠 Tech Stack

- **Backend**: Cloudflare Workers, Hono, Durable Objects, TypeScript
- **Frontend**: React 18, Vite, React Router, TanStack React Query, shadcn/ui, Tailwind CSS, Lucide Icons
- **State/UI**: Zod, React Hook Form, Framer Motion, Sonner (toasts)
- **Tools**: Bun (package manager), Wrangler (deployment), ESLint, TypeScript 5

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh/) installed (≥1.0)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (`bunx wrangler@latest` or global install)

### Installation

```bash
bun install
```

### Local Development

```bash
# Start dev server (frontend + worker proxy)
bun dev

# In another terminal, generate Worker types
bunx wrangler types
```

Open [http://localhost:3000](http://localhost:3000) (or your configured `${PORT}`).

### Build for Production

```bash
bun run build
```

## 📚 Usage Examples

### Backend API (via `/api/*`)

- `GET /api/users` - List users (paginated)
- `POST /api/users` - Create user `{ name: "Alice" }`
- `DELETE /api/users/:id` - Delete user
- `POST /api/users/deleteMany` - Bulk delete `{ ids: ["id1", "id2"] }`
- Similar for `/api/chats` and `/api/chats/:chatId/messages`

All endpoints return `{ success: true, data: ... }` or `{ success: false, error: "..." }`.

### Frontend Pages

Replace `src/pages/HomePage.tsx` with your app. Current demo shows loading spinner + API integration template.

Uses `api(path)` helper in `src/lib/api-client.ts` for type-safe fetches.

Extend `worker/user-routes.ts` for new endpoints and `worker/entities.ts` for new entities.

## ☁️ Deployment

1. **Login to Cloudflare**:
   ```bash
   bunx wrangler login
   ```

2. **Deploy**:
   ```bash
   bun run deploy
   ```

   Deploys Worker + static assets to Cloudflare Pages/Assets automatically.

3. **Custom Domain** (optional):
   Update `wrangler.jsonc` and run `bunx wrangler deploy`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/bilbywilby/privaguard-data-privacy-request-generator)

## 🧪 Project Structure

```
├── src/                 # React Vite app
├── worker/              # Cloudflare Worker (Hono API)
├── shared/              # Shared TypeScript types
├── tailwind.config.js   # Custom theme/animations
└── wrangler.jsonc      # DO bindings/migrations
```

## 🤝 Contributing

1. Fork & clone
2. `bun install`
3. `bun dev`
4. Add features/PRs to `src/pages/`, `worker/user-routes.ts`, `worker/entities.ts`

Lint: `bun lint`

## 📄 License

MIT - see [LICENSE](LICENSE) (add if needed).