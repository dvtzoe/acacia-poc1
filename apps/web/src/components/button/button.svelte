<script lang="ts">
  let { children, onclick, ...restProps } = $props();
</script>

<button {onclick} {...restProps}>
  {@render children?.()}
</button>
