import Logo from "@/components/ui/logo";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center gap-5 px-4 py-5">
      <div className="flex items-center">
        <Logo />
      </div>

      <LoginForm />
    </main>
  );
}
