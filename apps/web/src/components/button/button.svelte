<script lang="ts">
  let { children, ...restProps } = $props();
</script>

<button class="bg-purple-500 p-2" {...restProps}>
  {@render children?.()}
</button>
