#!/usr/bin/env bash
# Deploys a fresh Bóveda on Stellar testnet and fills it with 5555 XLM.
#
#   ./deploy.sh            # new vault, funded by a brand-new Friendbot account
#
# Each run creates its own admin key (Friendbot gives 10,000 XLM, enough for
# one vault plus fees), so it can be run again at once if a vault is emptied.
set -euo pipefail
cd "$(dirname "$0")"

export STELLAR_RPC_URL="${STELLAR_RPC_URL:-https://soroban-testnet.stellar.org}"
export STELLAR_NETWORK_PASSPHRASE="${STELLAR_NETWORK_PASSPHRASE:-Test SDF Network ; September 2015}"
CODE_HASH=7121f6ba9548cb8cf29a1d8dafcae8cefd0f5b97dbb5af2532eb6ffcb799e66e # sha256("Ship It")
WASM=../target/wasm32v1-none/release/boveda.wasm
ADMIN="boveda-$(date +%Y%m%d-%H%M%S)"

stellar contract build --package boveda >/dev/null
stellar keys generate "$ADMIN" >/dev/null
curl -sf "https://friendbot.stellar.org/?addr=$(stellar keys address "$ADMIN")" >/dev/null
echo "admin: $ADMIN ($(stellar keys address "$ADMIN"))"

XLM=$(stellar contract id asset --asset native)
ID=$(stellar contract deploy --wasm "$WASM" --source "$ADMIN" -- --token "$XLM" --code_hash "$CODE_HASH")
stellar contract invoke --id "$ID" --source "$ADMIN" -- deposit --from "$ADMIN" >/dev/null
BALANCE=$(stellar contract invoke --id "$ID" --source "$ADMIN" --send=no -- balance | tr -d '"')

echo "contract: $ID"
echo "balance:  $BALANCE stroops ($((BALANCE / 10000000)) XLM)"
echo "explorer: https://stellar.expert/explorer/testnet/contract/$ID"
