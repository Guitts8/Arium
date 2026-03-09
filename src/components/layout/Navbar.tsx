"use client";

import Image from "next/image";
import { nav, cta } from "@/content/navigation";
import { Container } from "./Container";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-black/25 backdrop-blur-xl">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/brand/logo.png"
              alt="Domum Tech"
              width={140}
              height={36}
              priority
            />
          </a>

          <nav className="hidden items-center gap-6 text-sm text-domum-muted md:flex">
            {nav.map((i) => (
              <a
                key={i.id}
                href={`#${i.id}`}
                className="transition hover:text-domum-fg"
              >
                {i.label}
              </a>
            ))}
          </nav>

          <Button href={cta.primary.href} variant="ghost" className="shadow-glow">
            {cta.primary.label}
          </Button>
        </div>
      </Container>
    </header>
  );
}
