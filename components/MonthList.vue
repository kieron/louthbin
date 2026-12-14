<script setup>
import { format } from "date-fns";

defineProps({ group: { type: Object, required: true } });
</script>

<template>
  <section>
    <h2>{{ group.month }}<small>{{ group.year }}</small></h2>
    <div v-for="bin in group.items" :key="bin.date + bin.name" class="row">
      <span>{{ format(bin.day, "EEE") }}</span>
      <b>{{ format(bin.day, "d") }}</b>
      <BinIcon :color="bin.type.color" />
      <div>{{ bin.type.label }}</div>
    </div>
  </section>
</template>

<style scoped>
section {
  padding: 7cqw 6cqw 0;
}
h2 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 900 8cqw/1 Fraunces, Georgia, serif;
  letter-spacing: -0.035em;
  margin: 0;
  border-bottom: 2px solid;
  padding-bottom: 3cqw;
}
small {
  font: 700 4cqw "DM Sans", sans-serif;
  letter-spacing: 0;
}
.row {
  height: 14.2cqw;
  display: grid;
  grid-template-columns: 12cqw 11cqw 11cqw 1fr;
  align-items: center;
  border-bottom: 1px solid #c1c1b6;
  font-size: 4.7cqw;
  letter-spacing: -0.03em;
}
.row b {
  font-size: 5.7cqw;
  font-variant-numeric: tabular-nums;
}
.row svg {
  width: 7.6cqw;
}
.row span {
  font-size: 4.2cqw;
  color: #54554e;
}
</style>
