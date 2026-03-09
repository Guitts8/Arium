import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function Hero() {
  const parts = copy.hero.title.split("alto padrão.");

  return (
    <section id="top" className="relative">
      <Container>
        <div className="relative py-20 md:py-28">
          <div className="max-w-3xl">
            <Reveal>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-domum-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-domum-cyan/80" />
                {copy.hero.badge}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="font-display text-4xl leading-tight md:text-6xl">
                {parts[0]}
                <span className="text-domum-cyan">alto padrão.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-domum-muted md:text-lg">
                {copy.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-2xl text-sm text-domum-muted">
                <span className="text-domum-fg/90">{copy.hero.manifesto}</span>
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="#contato" variant="primary">
                  {copy.hero.ctaPrimary}
                </Button>
                <Button href="#metodo" variant="ghost">
                  {copy.hero.ctaSecondary}
                </Button>
              </div>
            </Reveal>
          </div>

          <Divider className="my-14" />

          <div className="grid gap-4 md:grid-cols-3">
            {copy.positioning.pillars.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 0.05}>
                <div className="rounded-xl2 border border-white/10 bg-white/5 p-6">
                  <div className="text-sm text-domum-muted">{p.title}</div>
                  <div className="mt-2 text-base">{p.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
