import { Container } from "./Container";
import { copy } from "@/content/copy";

export function Footer() {
  return (
    <footer className="py-10">
      <Container>
        <div className="text-center text-xs text-domum-muted">
          © {new Date().getFullYear()} — {copy.footer.line}
        </div>
      </Container>
    </footer>
  );
}
