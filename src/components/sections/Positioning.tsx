import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function Positioning() {
  return (
    <section id="arquitetura" className="py-16">
      <Container>
        <Reveal>
          <p className="text-xs text-domum-muted">{copy.positioning.eyebrow}</p>
          <h2 className="mt-3 font-[var(--font-display)] text-2xl md:text-3xl">
            {copy.positioning.title}
          </h2>
          <p className="mt-3 max-w-3xl text-domum-muted">{copy.positioning.text}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.positioning.pillars.map((p, idx) => (
            <Reveal key={p.title} delay={idx * 0.05}>
              <Card className="p-6">
                <div className="text-base">{p.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-domum-muted">
                  {p.desc}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
