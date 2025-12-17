"use client";

import { useUserStore } from "@/stores/user-store";

export default function Home() {
  const { user, update } = useUserStore();
  const handleUpdateUser = () => {
    console.log("user data changed");
    const user = {
      id: 3,
      name: "Dipu",
      email: "dipushresth@getMaxListeners.com",
    };
    update(user);
  };

  return (
    <main className="flex gap-2 m-4 min-h-screen flex-col items-center p-24">
      <h2>Zustand State management</h2>
      <p>User:{JSON.stringify(user)}</p>
      <button className="bg-blue-400 p-2 rounded-sm" onClick={handleUpdateUser}>
        Get Update
      </button>
    </main>
  );
}
