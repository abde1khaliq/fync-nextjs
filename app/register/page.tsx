"use client";

import RegisterPage from "@/components/Auth/RegisterForm";
import Loader from "@/components/Misc/Loader";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Register() {
  const { status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return <Loader />;
  }

  if (status === "authenticated") {
    router.push("/me");
    return null;
  }
  return <RegisterPage />;
}
