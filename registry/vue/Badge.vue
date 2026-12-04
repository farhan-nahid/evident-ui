<script setup lang="ts">
withDefaults(
  defineProps<{ variant?: "primary" | "secondary" | "outline" | "destructive" }>(),
  { variant: "primary" }
);
</script>
<template>
  <span :class="['ev-badge', `ev-badge-${variant}`]"><slot /></span>
</template>
