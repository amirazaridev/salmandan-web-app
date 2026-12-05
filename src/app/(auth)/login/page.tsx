import LoginForm from "@/features/auth/components/login/login-form";
import Image from "next/image";

export default function LoginPage() {
  return (
    <>
      <Image
        width={200}
        height={100}
        className="z-10 -mb-15 h-auto w-40 md:w-50"
        alt="shield elderly"
        src="/images/login-illustration.png"
      />
      <LoginForm />
    </>
  );
}
