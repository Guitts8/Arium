import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function Projects() {
  return (
    <section id="projetos" className="py-16">
      <Container>
        <Reveal>
          <p className="text-xs text-domum-muted">{copy.projects.eyebrow}</p>
          <h2 className="mt-3 font-[var(--font-display)] text-2xl md:text-3xl">
            {copy.projects.title}
          </h2>
          <p className="mt-3 max-w-3xl text-domum-muted">{copy.projects.lead}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {copy.projects.cards.map((c, idx) => (
            <Reveal key={c.title} delay={idx * 0.05}>
              <Card className="p-6">
                <div className="text-base">{c.title}</div>
                <div className="mt-2 text-sm text-domum-muted">{c.meta}</div>
                <div className="mt-6 h-px w-full bg-white/8" />
                <div className="mt-4 text-sm text-domum-cyan/90">Ver detalhes →</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
