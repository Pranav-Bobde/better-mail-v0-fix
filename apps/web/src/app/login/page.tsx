import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-full items-center justify-center bg-background px-6 py-12 text-foreground">
      <LoginForm />
    </main>
  );
}
