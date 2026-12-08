<script lang="ts">
  import { Button } from "../components/button";
  import { router, PageState } from "../lib/router.svelte";
</script>

<div class="flex w-full">
  <div class="w-1/2"></div>
  <div class="w-1/2">
    <div class="m-12">
      <Button
        onclick={() => {
          router.page = PageState.Chat;
        }}
      >
        chat
      </Button>
    </div>
  </div>
</div>
