<script lang="ts">
import type { PageData } from "./$types";

const { data } = $props<{
  data: PageData;
}>();

const { users } = data;
</script>

<h2>
  사용자 목록
</h2>
<ul>
  {#each users as user (user.username)}
    <li>{user.username}</li>
    <li>{user.fullname}</li>
    <li>{user.email}</li>
    <li>{user.createdAt}</li>
  {/each}
</ul>