<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
    size?: "sm" | "md" | "lg";
  }>(),
  { variant: "primary", size: "md" }
);
</script>

<template>
  <button
    :class="['ev-btn', `ev-btn-${variant}`, size !== 'md' ? `ev-btn-${size}` : '']"
  >
    <slot />
  </button>
</template>
