# syntax=docker/dockerfile:1

ARG NODE_VERSION=22-alpine

FROM node:${NODE_VERSION} AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Install dependencies in a separate layer so they are cached until the
# lockfile changes and can be reused by the dev and production stages.
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# Development stage used by docker-compose. The source is bind-mounted over
# /app, but node_modules lives in a named volume seeded from this image.
FROM base AS dev
ENV NODE_ENV=development
COPY --from=deps /app/node_modules ./node_modules
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
    && chmod +x /usr/local/bin/docker-entrypoint.sh
COPY . .
# Seed the lockfile hash so a fresh node_modules volume copied from this image
# is considered up to date and the entrypoint skips an unnecessary npm ci.
RUN sha256sum package-lock.json | cut -d ' ' -f 1 > node_modules/.package-lock-hash
EXPOSE 3000
ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0", "--port", "3000"]

# Production build. The Laravel API URL is baked into the client bundle, so it
# must be a URL the browser can reach (see NEXT_PUBLIC_API_URL in compose).
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_API_URL=http://localhost:8000/api
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_OUTPUT=standalone
RUN npm run build

# Minimal production runtime.
FROM base AS runner
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
