<script lang="ts">
  export let variant: "primary" | "secondary" | "outline" | "ghost" | "destructive" = "primary";
  export let size: "sm" | "md" | "lg" = "md";
</script>

<button
  class="ev-btn ev-btn-{variant} {size !== 'md' ? `ev-btn-${size}` : ''}"
  on:click
  {...$$restProps}
>
  <slot />
</button>
