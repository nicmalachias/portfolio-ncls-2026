import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/app/components/ui/button";

/**
 * Shown for an address that matches no route at all, which lands outside the
 * `[locale]` segment: there is no locale to read and no messages to translate
 * with. So the copy is fixed and carries both languages the site serves, and
 * the layout stands on its own, without the header and footer.
 */

export const metadata: Metadata = {
  title: "Página não encontrada | Nícolas Malachias",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-sm font-medium text-primary">Erro 404</p>
      <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.95] tracking-[-0.02em]">
        Página não encontrada
      </h1>
      <p className="max-w-[46ch] text-base leading-relaxed text-muted-foreground">
        O endereço que você abriu não existe.
        <span className="mt-1 block" lang="en">
          This address doesn’t exist.
        </span>
      </p>
      <Button asChild size="pill" className="mt-2">
        <Link href="/">Voltar para o início</Link>
      </Button>
    </main>
  );
}
