"use client";

import React from "react";
import { Mail, ExternalLink, FileText } from "lucide-react";
import { COLORS, fontDisplay, fontBody } from "@/lib/tokens";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" style={{ padding: "110px 0", scrollMarginTop: 80 }}>
      <Container>
        <Reveal style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
          <Eyebrow>Get in touch</Eyebrow>
          <h2 style={{ fontFamily: fontDisplay, fontWeight: 500, fontSize: "clamp(30px, 4vw, 44px)", letterSpacing: "-0.02em", color: COLORS.ink, margin: "0 0 20px", lineHeight: 1.15 }}>
            Let&apos;s build meaningful products together.
          </h2>
          <p style={{ fontFamily: fontBody, fontSize: 16, color: COLORS.muted, marginBottom: 36 }}>
            Open to Product Designer roles in B2B SaaS and AI-native teams.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Button variant="accent" href="mailto:akshayashokan248@gmail.com" icon={Mail}>Email me</Button>
            <Button variant="secondary" href="https://www.linkedin.com/in/akshayashokanpothan/" icon={ExternalLink}>LinkedIn</Button>
            <Button variant="secondary" href="https://drive.google.com/file/d/1fUnnjfw44ARqEOO-XzEEz8sHEeceDauG/view?usp=sharing" icon={FileText}>Resume</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
