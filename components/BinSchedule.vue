<script setup>
import { differenceInCalendarDays, format } from "date-fns";
import binData, { greenWasteRenewBy } from "~/constants/binData.js";
import { binTypes, buildIcs, londonToday, parseDay } from "~/utils/bins.js";

// "Today" in Louth, worked out when the page is rendered and again in the browser,
// so a page served from the cache never shows yesterday's bins.
const today = useState("today", londonToday);
onMounted(() => {
  today.value = londonToday();
});
const todayDate = computed(() => parseDay(today.value));

const upcoming = computed(() =>
  binData
    .filter((bin) => bin.date >= today.value)
    .map((bin) => ({ ...bin, day: parseDay(bin.date), type: binTypes[bin.name] }))
);

const hero = computed(() => {
  const first = upcoming.value[0];
  if (!first) return null;
  const sameDay = upcoming.value.filter((bin) => bin.date === first.date);
  const daysAway = differenceInCalendarDays(first.day, todayDate.value);
  let when = "Next up";
  if (daysAway === 0) when = "Today!";
  else if (daysAway === 1) when = "Tomorrow!";
  else if (daysAway < 7) when = `${format(first.day, "EEEE")}!`;
  const longest = Math.max(...first.type.headline.map((line) => line.length));
  return {
    ...first,
    when,
    also: sameDay.slice(1).map((bin) => bin.type.label.toLowerCase()),
    // Shrink long headlines so they don't run into the mascot.
    headlineSize: `${Math.min(15.9, 96 / longest)}cqw`,
  };
});

const months = computed(() => {
  const rest = upcoming.value.filter((bin) => bin.date !== hero.value?.date);
  const groups = [];
  for (const bin of rest) {
    const key = format(bin.day, "yyyy-MM");
    if (groups.at(-1)?.key !== key) {
      groups.push({ key, month: format(bin.day, "MMMM"), year: format(bin.day, "yyyy"), items: [] });
    }
    groups.at(-1).items.push(bin);
  }
  return groups;
});

const showRenewal = computed(() => {
  const days = differenceInCalendarDays(parseDay(greenWasteRenewBy), todayDate.value);
  return days >= 0 && days <= 90;
});

const lastDate = computed(() => {
  const last = binData.at(-1);
  return last ? format(parseDay(last.date), "EEE d MMM yyyy") : null;
});

function addToCalendar() {
  const blob = new Blob([buildIcs(upcoming.value)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "louth-bin.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
</script>

<template>
  <main :class="{ single: months.length < 2 }">
    <article>
      <header>
        <nav>
          <h1 class="brand">Louth Bin</h1>
          <button v-if="upcoming.length" type="button" @click="addToCalendar">
            <svg width="17" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <rect x="2" y="4" width="16" height="14" rx="1" />
              <path d="M6 1v6m8-6v6M2 9h16m-8 2v5m-2.5-2.5h5" />
            </svg>
            Add to calendar
          </button>
        </nav>

        <div v-if="hero" class="hero">
          <div class="scribble">{{ hero.when }}</div>
          <h2 class="headline" :style="{ fontSize: hero.headlineSize }">
            <template v-for="(line, i) in hero.type.headline" :key="line"><br v-if="i" />{{ line }}</template>
          </h2>
          <b v-if="hero.type.headline.join(' ') !== hero.type.label">{{ hero.type.label }}</b>
          <b v-if="hero.also.length" class="also">+ {{ hero.also.join(" and ") }} too</b>
          <BigBin class="big" :colors="hero.type.big" />
        </div>
        <div v-else class="hero">
          <div class="scribble">Hmm…</div>
          <h2 class="headline">No dates</h2>
          <b>The next council calendar isn't on here yet.</b>
        </div>

        <div v-if="hero" class="line">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="13" r="9" />
            <path d="M12 8v5l4 2M2 5l4-3m12 0 4 3M6 21l-1 2m13-2 1 2" />
          </svg>
          {{ format(hero.day, "EEE d MMM") }} · Out by 5:30am
        </div>
      </header>

      <div class="note">
        <svg viewBox="0 0 40 40" stroke="#21221f" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
          <path fill="#bbcf83" d="M6 13h28l-3 22H9Z" />
          <path fill="#819951" d="M4 14V9h32v5Z" />
          <path d="M13 9V5h14v4M5 15c2 19 29 19 30 0" fill="none" />
        </svg>
        <div><b>Food caddy</b><br />Collected every week.</div>
      </div>

      <div v-if="showRenewal" class="note">
        <svg viewBox="0 0 40 40" stroke="#21221f" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
          <path fill="#91cb57" d="M9 29Q0 10 35 4q1 32-26 25Z" />
          <path d="M4 36 27 13M16 24l1-9m-1 9 10-1" fill="none" />
        </svg>
        <div>Renew your green waste subscription by <b>{{ format(parseDay(greenWasteRenewBy), "d MMM yyyy") }}</b>.</div>
      </div>

      <InstallPrompt />

      <MonthList v-if="months[0]" :group="months[0]" />

      <footer :class="{ 'only-wide': months.length > 1 }">
        <span class="sign">sry if its wrong ~ kieron</span>
        <small v-if="lastDate">Dates up to {{ lastDate }}</small>
      </footer>
    </article>

    <article v-if="months.length > 1" class="later">
      <MonthList v-for="group in months.slice(1)" :key="group.key" :group="group" />
      <footer class="only-narrow">
        <span class="sign">sry if its wrong ~ kieron</span>
        <small v-if="lastDate">Dates up to {{ lastDate }}</small>
      </footer>
    </article>
  </main>
</template>

<style scoped>
main {
  max-width: 880px;
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  padding: 18px;
  align-items: start;
}
main.single {
  grid-template-columns: minmax(0, 460px);
  justify-content: center;
}
article {
  container-type: inline-size;
  background: var(--paper);
  box-shadow: 0 2px 6px #28201818;
}
@media (min-width: 680px) and (min-height: 790px) {
  article:first-child {
    position: sticky;
    top: 18px;
  }
}
header {
  background: var(--sun);
  padding: 0 6cqw 6cqw;
  border-bottom: 2px solid;
}
nav,
.line,
.note {
  display: flex;
  align-items: center;
}
nav {
  justify-content: space-between;
  height: 17cqw;
  border-bottom: 1.5px solid;
}
.brand,
.headline {
  font: 900 7.3cqw/1 Fraunces, Georgia, serif;
  letter-spacing: -0.035em;
  margin: 0;
}
button {
  color: inherit;
  display: flex;
  gap: 5px;
  align-items: center;
  background: none;
  border: 0;
  padding: 8px 0;
  font: 700 3.9cqw "DM Sans", sans-serif;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.hero {
  position: relative;
  padding: 6cqw 0 5cqw;
  min-height: 52cqw;
}
.scribble {
  font: 600 10.2cqw/1 Caveat, cursive;
  color: var(--blue);
  transform: rotate(-5deg);
  width: fit-content;
}
.headline {
  position: relative;
  z-index: 1;
  font-size: 15.9cqw;
  line-height: 0.87;
  margin: 3cqw 0;
  letter-spacing: -0.045em;
  max-width: 62cqw;
}
.hero b {
  display: block;
  font-size: 4.7cqw;
  max-width: 55cqw;
}
.hero .also {
  margin-top: 1cqw;
  font-weight: 500;
}
.big {
  position: absolute;
  width: 43cqw;
  right: -4cqw;
  top: 8cqw;
}
.line {
  gap: 2.4cqw;
  font-size: 5.2cqw;
  font-weight: 700;
  letter-spacing: -0.035em;
  border-top: 1.5px solid;
  padding-top: 4cqw;
}
.line svg {
  width: 6.4cqw;
  flex: none;
}
.note {
  gap: 3.4cqw;
  margin: 5cqw 6cqw 0;
  font-size: 4.3cqw;
  line-height: 1.35;
  letter-spacing: -0.015em;
}
.note svg {
  width: 10cqw;
  flex: none;
}
footer {
  margin: 6cqw auto 0;
  padding-bottom: 7cqw;
  text-align: center;
}
.sign {
  display: block;
  font: 600 6.6cqw/1 Caveat, cursive;
  color: var(--blue);
  transform: rotate(-3deg);
}
footer small {
  display: block;
  margin-top: 3cqw;
  font-size: 3.4cqw;
  color: #6b6c64;
}
.later {
  padding-bottom: 7cqw;
}
.only-narrow {
  display: none;
}
@media (max-width: 679px) {
  main,
  main.single {
    display: block;
    padding: 0;
    max-width: 460px;
  }
  article {
    box-shadow: none;
  }
  .only-wide {
    display: none;
  }
  .only-narrow {
    display: block;
  }
  .later {
    padding-bottom: 0;
  }
}
</style>
