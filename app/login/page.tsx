"use client";

import LoginPage from "@/components/Auth/LoginForm";
import Loader from "@/components/Misc/Loader";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Login() {
  const { status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return <Loader />;
  }

  if (status === "authenticated") {
    router.push("/me");
    return null;
  }

  return <LoginPage />;
}
