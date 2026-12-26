import { Suspense } from "react";

import { headers } from "next/headers";

import { redirect } from "next/navigation";
import LoginForm from "../_components/LoginForm";
import { auth } from "@/app/lib/auth";
import SkeletonCard from "@/components/shared/Skeleton-Card";

async function LoginContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect("/");
  }

  return <LoginForm />;
}

export default function LoginPage() {
  return (
    <Suspense fallback={<SkeletonCard/>}>
      <LoginContent />
    </Suspense>
  );
}
