import { FileText } from "lucide-react";
import { LinkedinIcon } from "@/app/components/ui/brand-icons";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { RESUME_URL } from "@/app/components/home/links";
import { FooterShell } from "./FooterShell";
import { FooterEmail } from "./FooterEmail";
import { BackToTopButton } from "./BackToTopButton";
import { FooterRise, FooterWords } from "./FooterReveals";

const smallLink =
  "flex items-center gap-2 text-white/75 underline decoration-white/30 underline-offset-[6px] transition-colors duration-300 hover:text-white hover:decoration-white";

export const Footer = () => {
  const t = useTranslations("footer");
  const th = useTranslations("home");
  const locale = useLocale();

  return (
    <FooterShell>
      <div className="container mx-auto flex min-h-screen flex-col px-6 pb-8 pt-28 md:pb-10 lg:px-8">
        <div className="my-auto py-16 [container-type:inline-size]">
          <h2 className="text-lg text-white/75 md:text-xl">
            <FooterWords>{t("cta")}</FooterWords>
          </h2>
          <FooterEmail />
          <FooterRise delay={0.35}>
            <span
              aria-hidden="true"
              className="ml-2 mt-6 block h-8 w-px bg-white/30 md:mt-8"
            />
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-base md:text-lg">
              <a
                href={RESUME_URL[locale === "en" ? "en" : "pt"]}
                target="_blank"
                rel="noreferrer"
                className={smallLink}
              >
                <FileText aria-hidden="true" className="size-4" />
                {th("card2Cta")}
              </a>
              <a
                href="https://www.linkedin.com/in/nicolas-malachias/"
                target="_blank"
                rel="noreferrer"
                className={smallLink}
              >
                <LinkedinIcon aria-hidden="true" className="size-4" />
                LinkedIn
              </a>
            </div>
          </FooterRise>
        </div>

        <FooterRise
          delay={0.5}
          className="flex items-center justify-between gap-6 text-sm md:text-base"
        >
          <div className="flex items-center gap-2">
            <p className="text-white/70">
              &copy; {new Date().getFullYear()} Nícolas Malachias
            </p>
            <Link
              href="/admin"
              className="ml-2 select-none text-[10px] text-white/10 transition-colors duration-300 hover:text-white/40"
              title="Admin"
            >
              •
            </Link>
          </div>
          <BackToTopButton />
        </FooterRise>
      </div>
    </FooterShell>
  );
};
