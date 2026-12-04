<script lang="ts">
  export let variant: "primary" | "secondary" | "outline" | "destructive" = "primary";
</script>
<span class="ev-badge ev-badge-{variant}"><slot /></span>
