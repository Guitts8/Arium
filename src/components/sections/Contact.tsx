import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { Input, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { copy } from "@/content/copy";

export function Contact() {
  return (
    <section id="contato" className="py-16">
      <Container>
        <Reveal>
          <Card className="relative overflow-hidden p-8 md:p-12 shadow-glow">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(900px 360px at 20% 20%, rgba(88,225,237,.14), transparent 55%)",
              }}
            />

            <div className="relative grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-xs text-domum-muted">{copy.contact.eyebrow}</p>
                <h2 className="mt-3 font-[var(--font-display)] text-2xl md:text-3xl">
                  {copy.contact.title}
                </h2>
                <p className="mt-3 text-domum-muted">{copy.contact.text}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="#" variant="primary">WhatsApp</Button>
                  <Button href="mailto:contato@domumtech.com" variant="ghost">
                    contato@arium.com
                  </Button>
                </div>
              </div>

              <form className="grid gap-3">
                <Input placeholder="Nome" />
                <Input placeholder="WhatsApp" />
                <Input placeholder="Cidade" />
                <Textarea placeholder="Objetivo do projeto (ambientes, prioridade, prazo)." />
                <Button href="#" variant="primary" className="h-12 rounded-xl2 justify-center">
                  Solicitar diagnóstico
                </Button>
                <p className="text-xs text-domum-muted">{copy.contact.formNote}</p>
              </form>
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
