<script lang="ts">
import { toUpperCase } from "@monorepo/libs-common";

const greet: string = $state("hello, world");
</script>

<h1>Welcome to {toUpperCase(greet)}</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>