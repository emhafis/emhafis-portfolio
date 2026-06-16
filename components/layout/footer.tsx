import { Container } from "@/components/layout/container";

export function Footer() {
  return (
    <footer className="border-t py-8">
      <Container>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Muhammad Hafidz Arbanov
        </p>
      </Container>
    </footer>
  );
}