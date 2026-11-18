#!/bin/sh
set -e

# The source directory is bind-mounted over /app, and node_modules is a named
# volume. If the volume is empty (fresh clone or after it was removed) install
# the dependencies before starting the dev server.
if [ ! -d node_modules/next ]; then
    echo "[entrypoint] node_modules is missing, running npm ci..."
    npm ci
fi

exec "$@"
