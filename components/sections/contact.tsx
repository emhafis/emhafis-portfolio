import { Container } from "@/components/layout/container";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-24"
    >
      <Container>
        <div className="max-w-2xl">

          <p className="text-sm text-muted-foreground">
            Contact
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Let's build something together.
          </h2>

          <p className="mt-6 text-muted-foreground">
            Feel free to reach out for collaboration,
            opportunities, or just a friendly chat.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a href="mailto:emhafis04@gmail.com">
              emhafis04@email.com
            </a>

            <a href="https://github.com/emhafis">
              GitHub
            </a>

            <a href="https://linkedin.com/in/emhafis">
              LinkedIn
            </a>

            <a href="https://www.instagram.com/apitarbanov/">
              Instagram
            </a>
          </div>

        </div>
      </Container>
    </section>
  );
}