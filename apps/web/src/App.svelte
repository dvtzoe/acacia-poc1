<script lang="ts">
  import Home from "./pages/home.svelte";
  import Chat from "./pages/chat.svelte";

  import { PageState, router } from "./lib/router.svelte";
  const PAGES = {
    [PageState.Home]: Home,
    [PageState.Chat]: Chat,
  };
  const CurrentPage = $derived(PAGES[router.page]);
</script>

<main class="flex min-h-screen">
  <CurrentPage />
</main>
