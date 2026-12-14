<script setup>
// Offers "add to home screen": a real install button where the browser supports it
// (Chrome, Edge, Android), and the Share-menu instructions on iPhone/iPad Safari.
const mode = ref(null); // "prompt" | "ios" | null
let deferred = null;

const DISMISSED = "louthbin-install-dismissed";

function onBeforeInstall(event) {
  event.preventDefault();
  deferred = event;
  if (!localStorage.getItem(DISMISSED)) mode.value = "prompt";
}

onMounted(() => {
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (standalone || localStorage.getItem(DISMISSED)) return;
  window.addEventListener("beforeinstallprompt", onBeforeInstall);
  window.addEventListener("appinstalled", dismiss);
  const ua = navigator.userAgent;
  const iOS = /iPhone|iPad|iPod/.test(ua) || (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
  if (iOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)) mode.value = "ios";
});

onBeforeUnmount(() => {
  window.removeEventListener("beforeinstallprompt", onBeforeInstall);
  window.removeEventListener("appinstalled", dismiss);
});

async function install() {
  if (!deferred) return;
  deferred.prompt();
  await deferred.userChoice;
  deferred = null;
  mode.value = null;
}

function dismiss() {
  localStorage.setItem(DISMISSED, "1");
  mode.value = null;
}
</script>

<template>
  <div v-if="mode" class="install">
    <svg viewBox="0 0 40 40" stroke="#21221f" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
      <rect x="10" y="3" width="20" height="34" rx="4" fill="#ffdf62" />
      <path d="M16 31h8" stroke-linecap="round" />
      <path d="M20 10v12m-5-5 5 5 5-5" fill="none" stroke-linecap="round" />
    </svg>
    <div v-if="mode === 'prompt'">
      <b>Keep it on your phone</b><br />
      <button type="button" class="link" @click="install">Add to home screen</button>
      · <button type="button" class="link muted" @click="dismiss">No thanks</button>
    </div>
    <div v-else>
      <b>Keep it on your phone</b><br />
      Tap <span class="share" aria-label="Share">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v11M6 6l4-4 4 4M5 9H4v9h12V9h-1" /></svg>
      </span> then <b>Add to Home Screen</b>.
      <button type="button" class="link muted" @click="dismiss">Got it</button>
    </div>
  </div>
</template>

<style scoped>
.install {
  display: flex;
  align-items: center;
  gap: 3.4cqw;
  margin: 5cqw 6cqw 0;
  font-size: 4.3cqw;
  line-height: 1.35;
  letter-spacing: -0.015em;
}
.install > svg {
  width: 10cqw;
  flex: none;
}
.link {
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  font-weight: 700;
  color: var(--blue);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.muted {
  color: #6b6c64;
  font-weight: 500;
}
.share svg {
  display: inline-block;
  width: 1.1em;
  height: 1.1em;
  vertical-align: -0.15em;
}
</style>
