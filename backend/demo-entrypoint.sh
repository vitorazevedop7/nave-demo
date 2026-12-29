#!/bin/sh
# Início da demo pública (ver Dockerfile.demo): sobe o banco local, recarrega
# os dados fictícios e inicia a API.
set -e

pg_ctl start -w -l /tmp/postgres.log -o "-c listen_addresses=127.0.0.1 -c shared_buffers=16MB -c max_connections=10 -c max_wal_size=64MB -c min_wal_size=32MB -c autovacuum=off -c fsync=off"

# Sem segredo definido, sorteia um: as sessões acabam junto com os dados.
if [ -z "$JWT_SECRET" ]; then
  JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
  export JWT_SECRET
fi

echo "Demo pública: carregando os dados fictícios..."
node dist/src/seed.js

exec node dist/src/main
