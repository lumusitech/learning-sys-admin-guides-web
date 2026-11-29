#!/usr/bin/env bash
set -euo pipefail
source "$(dirname "$0")/lib.sh"

require "$TF_BIN"
require docker
require curl

prepare_tf

echo "Inicializando Terraform..."
tf init -upgrade

echo "Aplicando infraestructura..."
tf apply -auto-approve

wait_http 30
bash scripts/verify.sh

echo
echo "Terraform: cd \"$TF_DIR\" && terraform plan"
echo "Servicio:  http://localhost:${PORT}/"
