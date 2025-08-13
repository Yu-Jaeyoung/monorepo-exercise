import type { User } from "@monorepo/libs-common";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
  try {
    const response = await fetch("http://localhost:3000/users");

    if (!response.ok) {
      throw new Error(`HTTP ERROR: ${response.status}`);
    }

    const users: User = await response.json();

    return { users };
  } catch (e) {
    console.error(`사용자 정보를 불러오는데 실패했습니다. ${e}`);

    return {
      users: null,
      error: `데이터를 불러올 수 없습니다.`,
    };
  }
};
