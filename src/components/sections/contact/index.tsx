"use client";

import { SectionShell } from "@/components/common/SectionShell";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ContactForm } from "@/components/sections/contact/ContactForm";

type Origin = "top-right" | "top-left" | "bottom-right" | "bottom-left";

export function ContactSection({ rayOrigin, className }: { rayOrigin?: Origin; className?: string }) {
  return (
    <SectionShell id="contact" className={`bg-muted/30 ${className ?? ""}`.trim()} rayOrigin={rayOrigin}>
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          description="Have a project in mind or just want to say hi? Drop me a message."
        />

        <div className="mx-auto grid max-w-3xl gap-10 lg:grid-cols-[1fr_auto] lg:items-start">
          <ContactForm />

          <div className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left">
            <p className="text-sm text-muted-foreground">
              Or reach out directly at{" "}
              <a
                href="mailto:azisdryaa9128@gmail.com"
                className="text-foreground underline underline-offset-4 hover:text-amber-500 transition-colors"
              >
                azisdryaa9128@gmail.com
              </a>
            </p>
            <SocialLinks />
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
