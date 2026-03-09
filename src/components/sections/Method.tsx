import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function Method() {
  return (
    <section id="metodo" className="py-16">
      <Container>
        <Reveal>
          <p className="text-xs text-domum-muted">{copy.method.eyebrow}</p>
          <h2 className="mt-3 font-[var(--font-display)] text-2xl md:text-3xl">
            {copy.method.title}
          </h2>
          <p className="mt-3 text-domum-muted">{copy.method.lead}</p>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-4">
          {copy.method.steps.map((s, idx) => (
            <Reveal key={s.n} delay={idx * 0.05}>
              <Card className="flex h-full flex-col p-6">
                <div className="text-xs text-domum-muted">{s.n}</div>

                {/* Título com altura padronizada (evita o card 03 “crescer”) */}
                <div className="mt-2 min-h-[3.25rem] text-base leading-snug">
                  {s.t}
                </div>

                <div className="mt-2 text-sm leading-relaxed text-domum-muted">
                  {s.d}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
