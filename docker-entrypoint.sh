#!/bin/sh
set -e

cd /app

# The source is bind-mounted over /app while node_modules is a named volume.
# That volume can be stale (created from an older image or an older lockfile):
# adding a dependency then makes local `npm run dev` work while the container
# keeps serving the old node_modules and fails with "Module not found".
# Store a hash of the lockfile inside the volume and reinstall when it changes.
HASH_FILE=node_modules/.package-lock-hash

if command -v sha256sum >/dev/null 2>&1; then
    current_hash=$(sha256sum package-lock.json | cut -d ' ' -f 1)
elif command -v shasum >/dev/null 2>&1; then
    current_hash=$(shasum -a 256 package-lock.json | cut -d ' ' -f 1)
else
    current_hash=$(cksum package-lock.json | cut -d ' ' -f 1)
fi
stored_hash=$(cat "$HASH_FILE" 2>/dev/null || true)

if [ ! -d node_modules/next ] || [ "$current_hash" != "$stored_hash" ]; then
    echo "[entrypoint] node_modules is missing or stale, running npm ci..."
    npm ci
    printf '%s\n' "$current_hash" > "$HASH_FILE"
fi

# The Prisma client lives in src/generated/prisma, which is not committed and
# may be missing or stale in the bind-mounted source; regenerate it on start.
if [ -f prisma7.config.ts ]; then
    echo "[entrypoint] ensuring Prisma client is generated..."
    npx prisma generate
fi

exec "$@"
