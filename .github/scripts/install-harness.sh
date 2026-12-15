#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
# Copyright (c) 2026 ayleen
set -euo pipefail

archive="${RUNNER_TEMP:?}/dsh-0.1.2-rc.1.tgz"
sha512='44fab8f13cf1bf0a5d4fdffb5b5b5b8590c132678af9bc43ad7f5ca900b6ed6c7f2eab60245f0f49addbdf1ae253ca31b6f870626936d70d9c7a3dee310ae754'
curl --fail --silent --show-error --retry 3 \
  'https://registry.npmjs.org/@deepseek-ai/dsh/-/dsh-0.1.2-rc.1.tgz' --output "$archive"
printf '%s  %s\n' "$sha512" "$archive" | sha512sum --check
npm install --global "$archive"
dsh --version
