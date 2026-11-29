#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${1:-dist-labs}"
case "$OUT" in
  /*) ;;
  *) OUT="$ROOT/$OUT" ;;
esac

cd "$ROOT"
rm -rf "$OUT"
mkdir -p "$OUT"

zip_lab() {
  local name="$1"
  shift
  zip -qr "$OUT/$name.zip" "$@" \
    -x '*/cache/*' '*.qcow2' '*/keys/*' '*/.terraform/*' '*.tfstate*' '*.pid' '*.log' '*/.DS_Store'
}

zip_lab boot-recovery public/labs/boot
zip_lab databases public/labs/db
zip_lab kubernetes public/labs/k8s
zip_lab identity-access public/labs/identity
zip_lab time public/labs/time
zip_lab iac public/labs/iac
zip_lab email public/labs/email

# Capstone necesita el resto de labs para orquestarlos.
zip_lab capstone \
  public/labs/boot public/labs/db public/labs/k8s public/labs/identity \
  public/labs/time public/labs/iac public/labs/email public/labs/capstone

echo "Packs creados en $OUT:"
ls -lh "$OUT"/*.zip
