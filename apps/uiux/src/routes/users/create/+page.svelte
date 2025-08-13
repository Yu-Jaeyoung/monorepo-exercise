<script lang="ts">
import { type User, UserSchema } from "@monorepo/libs-common";
import type { z } from "zod";

const UserFormSchema = UserSchema.pick({
  username: true,
  fullname: true,
  email: true,
});

type UserForm = z.infer<typeof UserFormSchema>;

let formData: UserForm = {
  username: "",
  fullname: "",
  email: "",
};

let errors: z.ZodFormattedError<UserForm> | null = null;
let createdUser: User | null = null;

async function handleSubmit(event: SubmitEvent) {
  event.preventDefault();

  errors = null;
  createdUser = null;

  const result = UserFormSchema.safeParse(formData);

  if (!result.success) {
    errors = result.error.format();
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result.data),
    });

    if (!response.ok) {
      throw Error("API 요청 실패.");
    }

    createdUser = await response.json();

    formData = {
      username: "",
      fullname: "",
      email: "",
    };
  } catch (e) {
    console.error(e);
    alert("사용자 생성에 실패했습니다.");
  }
}
</script>

<main class="p-8 max-w-md mx-auto">
  <h1 class="text-2xl font-bold mb-4">
    사용자 생성
  </h1>

  <form
    onsubmit={handleSubmit}
    class="space-y-4"
  >
    <div>
      <label for="username">
        Username
      </label>
      <input type="text"
             id="username"
             bind:value={formData.username}
      />
      {#if errors?.username}
        <p class="text-red-500">
          {errors.username._errors.join(", ")}
        </p>
      {/if}
    </div>
    <div>
      <label for="fullname">
        Fullname
      </label>
      <input type="text"
             id="fullname"
             bind:value={formData.fullname}
      />
      {#if errors?.fullname}
        <p class="text-red-500">
          {errors.fullname._errors.join(", ")}
        </p>
      {/if}
    </div>
    <div>
      <label for="email">
        Email
      </label>
      <input type="text"
             id="email"
             bind:value={formData.email}
      />
      {#if errors?.email}
        <p class="text-red-500">
          {errors.email._errors.join(", ")}
        </p>
      {/if}
    </div>
    <button type="submit">
      제출
    </button>
  </form>

  {#if createdUser}
    <div class="mt-8 p-4 bg-green-100">
      <h2 class="font-bold">
        성공적으로 생성됨
      </h2>
      <pre>
        {JSON.stringify(formData, null, 2)}
      </pre>
    </div>
  {/if}
</main>