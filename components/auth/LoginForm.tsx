"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import { useAuth } from "@/hooks/useAuth";
import { AuthCard, AuthPasswordField, AuthTextField } from "@/components/auth/AuthCard";

export function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const router = useRouter();

  const { isAuthenticated, login, loginWithGoogle, isLoading } = useAuth();

  async function handleSubmit(event) {
    event.preventDefault();

    if (isAuthenticated) {
      toast.error("User is already logged in");
      router.push("/");
      return;
    }
    const email = formData.email;
    const password = formData.password;
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    login(email, password).then(() => {
      toast.success("Logged in successfully!");
      router.push("/");
    }).catch((error) => {
      toast.error(error?.message || "Login failed!");
      console.error(error);
      throw error;
    });
  }

  async function handleGoogleLogin() {
    if (isAuthenticated) {
      toast.error("User is already logged in");
      router.push("/");
      return;
    }

    loginWithGoogle().then(() => {
      toast.success("Logged in successfully!");
      router.push("/");
    }).catch((error) => {
      toast.error(error?.message || "Google sign-in failed!");
      console.error(error);
      throw error;
    });
  }

  return (
    <AuthCard
      title="Log In"
      description="Welcome back. Sign in to your watchlist."
      submitLabel="Log In" isLoading={isLoading}
      onSubmit={handleSubmit}
      onGoogle={handleGoogleLogin}
      footerText="Don't have an account?"
      footerLinkLabel="Sign up"
      footerHref="/signup"
    >
      <AuthTextField
        label="Email"
        type="email"
        placeholder="someone@gmail.com"
        autoComplete="email"
        value={formData.email}
        onChange={(email) => setFormData({ ...formData, email })}
      />
      <AuthPasswordField
        autoComplete="current-password"
        value={formData.password}
        onChange={(password) => setFormData({ ...formData, password })}
      />
    </AuthCard>
  );
}
