import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function Systems() {
  return (
    <section id="sistemas" className="py-16">
      <Container>
        <Reveal>
          <p className="text-xs text-domum-muted">{copy.systems.eyebrow}</p>
          <h2 className="mt-3 font-[var(--font-display)] text-2xl md:text-3xl">
            {copy.systems.title}
          </h2>
          <p className="mt-3 max-w-3xl text-domum-muted">{copy.systems.lead}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {copy.systems.items.map((i, idx) => (
            <Reveal key={i.title} delay={idx * 0.04}>
              <Card className="p-6">
                <div className="text-base">{i.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-domum-muted">{i.desc}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
