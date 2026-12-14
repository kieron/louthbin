<script setup>
defineProps({ color: { type: String, required: true } });
</script>

<template>
  <svg viewBox="0 0 32 36" aria-hidden="true" :style="{ color }">
    <g stroke="#21221f" stroke-linejoin="round" stroke-width="1.8" fill="currentColor">
      <path d="M5 8h22l-2 23H7Z" />
      <path d="M2 9V6l5-1 2-2h14l2 2 5 1v3Z" />
      <path d="M10 12l1 15" opacity=".35" />
      <circle cx="8" cy="31" r="3" fill="#21221f" />
      <circle cx="24" cy="31" r="3" fill="#21221f" />
    </g>
  </svg>
</template>
