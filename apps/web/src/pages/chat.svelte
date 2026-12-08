<script lang="ts">
  import { Button } from "../components/button";
</script>

<div class="flex flex-col grow">
  <div class="flex h-2/3">
    <div class="w-1/2 bg-cyan-500">grid-1 avatar</div>
    <div class="w-1/2 bg-sky-500">grid-2 canvas</div>
  </div>
  <div class="bg-green-500 h-16 flex flex-row p-2 justify-center">
    <Button>say something button</Button>
  </div>
  <div class="bg-red-500 grow">dialog</div>
</div>
