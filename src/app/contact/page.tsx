import Container from "@/components/ui/Container";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="py-12">
      <Container>
        <h1 className="text-3xl font-bold text-slate-950">Contact us</h1>
        <p className="mt-2 max-w-xl text-slate-600">Tell us how we can help with an order, product, or account question.</p>
        <ContactForm />
      </Container>
    </main>
  );
}
