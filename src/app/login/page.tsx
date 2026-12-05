import AuthForm from "@/components/auth/AuthForm";
import Container from "@/components/ui/Container";

export default function LoginPage() {
  return (
    <main className="py-12">
      <Container>
        <section className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-7">
          <h1 className="mb-6 text-3xl font-bold">Sign in</h1>
          <AuthForm mode="login" />
        </section>
      </Container>
    </main>
  );
}
