// SPDX-License-Identifier: MIT
// Copyright (c) 2026 ayleen

const FLASH_NAMES = new Set(['deepseek-flash', 'deepseek-v4-flash', 'deepseek-v4-flash-vision-exp']);

export function isDeepSeekFlashModel(model) {
  return FLASH_NAMES.has(model);
}

// An OpenAI-compatible route can use a reseller or self-hosted endpoint.
// Only the direct DeepSeek Chat API proves that its Flash list price applies.
export function directDeepSeekFlashModel(route) {
  if (route?.providerId !== 'openai-compatible' || route.transport !== 'openai-chat'
    || !isDeepSeekFlashModel(route.nativeModel)) return null;
  return /^https:\/\/api\.deepseek\.com(?:\/v1)?\/?$/i.test(route.endpoint?.value)
    ? route.nativeModel : null;
}
