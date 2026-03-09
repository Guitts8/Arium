import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

export function DeliveryStandard() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <p className="text-xs text-domum-muted">{copy.delivery.eyebrow}</p>
          <h2 className="mt-3 font-[var(--font-display)] text-2xl md:text-3xl">
            {copy.delivery.title}
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <Card className="mt-10 p-6 md:p-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {copy.delivery.items.map((t) => (
                <li key={t} className="text-sm text-domum-muted">
                  <span className="mr-2 text-domum-cyan/80">•</span>
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}
