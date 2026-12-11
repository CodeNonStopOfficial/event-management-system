"use client";
import { ModeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  async function handleLogout() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login")
        },
      },
    });
  }
  return (
    <div>
      <h1>Home Page</h1>
      <Button onClick={handleLogout}>Login Button</Button>
      <ModeToggle />
    </div>
  );
}
