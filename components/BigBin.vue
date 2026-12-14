<script setup>
// The smiley mascot bin, recoloured per bin type.
defineProps({ colors: { type: Object, required: true } });
</script>

<template>
  <svg viewBox="0 0 160 194" aria-hidden="true">
    <ellipse cx="83" cy="178" rx="61" ry="5" fill="#d3a82b" />
    <g transform="rotate(10 85 105)" stroke="#21221f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path fill="none" d="M129 43V25h13v6h-12M23 27l-9-9m18 2-3-13M17 38 5 35" />
      <path :fill="colors.body" d="M30 46h101l-9 114-70 5Z" />
      <path :fill="colors.shade" d="M107 48h25l-9 112-21 2Z" />
      <path :fill="colors.lid" d="M23 44l4-9 14-1 10-9h49l14 7 15 1 7 11Z" />
      <path :fill="colors.shade" d="M22 42h114v8H22z" />
      <path d="m38 56 15 93m57-93-3 72M35 37h67" stroke="#74756d" stroke-width="2" fill="none" opacity=".7" />
      <g fill="#fffdf4" stroke="none">
        <ellipse cx="61" cy="81" rx="8" ry="14" />
        <ellipse cx="81" cy="80" rx="8" ry="14" />
      </g>
      <ellipse cx="58" cy="84" rx="3" ry="7" fill="#21221f" />
      <ellipse cx="78" cy="83" rx="3" ry="7" fill="#21221f" />
      <path d="M58 104q15 18 31-4m-4-1 7 2" :stroke="colors.face" fill="none" />
      <circle cx="61" cy="159" r="12" fill="#21221f" />
      <circle cx="111" cy="157" r="17" fill="#191a18" />
      <circle cx="111" cy="157" r="10" fill="#686a62" />
      <circle cx="111" cy="157" r="4" fill="#ffdf62" />
    </g>
  </svg>
</template>
