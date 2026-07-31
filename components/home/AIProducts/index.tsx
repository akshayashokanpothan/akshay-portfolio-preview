"use client";

import React, { useState, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COLORS, fontBody, fontDisplay, fontMono } from "@/lib/tokens";
import { Reveal } from "@/components/ui/Reveal";
import { AI_PRODUCTS } from "@/lib/data/work/ai-products";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Code2, Play } from "lucide-react";

function VideoPlayer({ videoUrl, posterUrl }: { videoUrl?: string; posterUrl?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!videoUrl) {
    return (
      <div style={{ position: "absolute", inset: 40, border: `1px dashed ${COLORS.borderStrong}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
        <div style={{ fontFamily: fontMono, fontSize: 14, color: COLORS.muted, textTransform: "uppercase", letterSpacing: "0.04em" }}>Video Strategy Placeholder</div>
        <div style={{ fontFamily: fontBody, fontSize: 14, color: COLORS.muted, textAlign: "center", maxWidth: 400, lineHeight: 1.6 }}>
          Awaiting real <strong>Fitness AI</strong> video and poster assets.
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, width: "100%", height: "100%", background: COLORS.bg }}>
      {!isPlaying && (
        <div 
          onClick={() => setIsPlaying(true)}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${posterUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 10
          }}
          className="video-poster"
        >
          {/* Subtle overlay for better play button contrast */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.1)" }} />
          
          <div 
            style={{ 
              width: 80, 
              height: 80, 
              borderRadius: "50%", 
              background: "rgba(255, 255, 255, 0.9)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              position: "relative",
              zIndex: 2,
              transition: "transform 0.2s ease",
            }}
            className="play-btn"
          >
            <Play fill={COLORS.ink} strokeWidth={0} size={28} style={{ marginLeft: 4 }} />
          </div>
        </div>
      )}

      {isPlaying && (
        <video 
          ref={videoRef}
          src={videoUrl}
          autoPlay
          controls
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
    </div>
  );
}

export function AIProducts() {
  const product = AI_PRODUCTS[0];
  
  if (!product) return null;

  return (
    <section id="ai-products" style={{ padding: "120px 0", background: COLORS.white }}>
      <Container>
        <div style={{ marginBottom: 48 }}>
          <SectionHeading
            eyebrow="Working Products"
            title="AI Products"
            subtitle="Working products designed, built, and shipped using AI-assisted development."
          />
        </div>

        <Reveal delay={100}>
          <div style={{
            border: `1px solid ${COLORS.border}`,
            borderRadius: 16,
            overflow: "hidden",
            background: COLORS.white,
          }}>
            {/* Header Area */}
            <div style={{ padding: "40px 48px", borderBottom: `1px solid ${COLORS.border}` }} className="product-header">
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#E8F5E9", padding: "4px 10px", borderRadius: 100 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4CAF50", display: "inline-block" }} className="pulse-dot" />
                  <span style={{ fontFamily: fontMono, fontSize: 11, color: "#2E7D32", textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 500 }}>
                    {product.heroContent.status}
                  </span>
                </div>
              </div>
              
              <h3 style={{ fontFamily: fontDisplay, fontSize: 40, fontWeight: 500, color: COLORS.ink, marginBottom: 12 }}>
                {product.heroContent.title}
              </h3>
              
              <p style={{ fontFamily: fontBody, fontSize: 18, lineHeight: 1.5, color: COLORS.inkSoft, maxWidth: 680, marginBottom: 24 }}>
                {product.heroContent.tagline}
              </p>
              
              <div style={{ fontFamily: fontBody, fontSize: 15, lineHeight: 1.6, color: COLORS.ink, background: COLORS.surface, padding: "16px 24px", borderRadius: 12, border: `1px solid ${COLORS.border}`, marginBottom: 36, maxWidth: 800 }}>
                <strong style={{ fontWeight: 600, color: COLORS.ink }}>The Problem: </strong>
                <span style={{ color: COLORS.inkSoft }}>{product.overview.problem?.replace("The Problem: ", "")}</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="meta-grid">
                <div>
                  <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>Contribution</div>
                  <div style={{ fontFamily: fontBody, fontSize: 14, color: COLORS.ink, lineHeight: 1.6 }}>
                    {product.contributions.join(" • ")}
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.muted, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>Technologies</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {product.technologies.map(tech => (
                      <span key={tech} style={{ fontFamily: fontBody, fontSize: 13, background: COLORS.surface, padding: "4px 10px", borderRadius: 6, border: `1px solid ${COLORS.border}` }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Area */}
            <div style={{ background: COLORS.surface, width: "100%", aspectRatio: "16/9", position: "relative", overflow: "hidden", borderBottom: `1px solid ${COLORS.border}` }} className="product-visual">
               <VideoPlayer videoUrl={product.videoUrl} posterUrl={product.posterUrl} />
            </div>

            {/* Gallery Area */}
            {product.gallery && product.gallery.length > 0 && (
              <div style={{ padding: "32px 48px", borderBottom: `1px solid ${COLORS.border}` }} className="product-gallery">
                <div style={{ fontFamily: fontMono, fontSize: 12, color: COLORS.muted, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.04em" }}>Supporting Features</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="gallery-grid">
                  {product.gallery.map((url, i) => (
                    <div key={i} style={{ aspectRatio: "4/3", background: COLORS.surface, borderRadius: 8, border: `1px dashed ${COLORS.borderStrong}`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                      {url ? (
                        <img src={url} alt={`Screenshot ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : (
                        <span style={{ fontFamily: fontMono, fontSize: 11, color: COLORS.muted }}>Screenshot {i + 1}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Area */}
            <div style={{ padding: "24px 48px", display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }} className="product-ctas">
              <Button variant="accent" href={product.links.live} icon={ArrowUpRight}>Open Product</Button>
              <Button variant="secondary" href={product.links.github} icon={Code2}>View Repository</Button>
              <span style={{ fontFamily: fontMono, fontSize: 13, color: COLORS.muted, marginLeft: "auto", display: "flex", alignItems: "center", height: 44, padding: "0 16px", background: COLORS.surface, borderRadius: 8, border: `1px solid ${COLORS.border}` }}>
                Product Walkthrough — Coming Soon
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
      <style>{`
        @keyframes pulse {
          0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.7); }
          70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(76, 175, 80, 0); }
          100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(76, 175, 80, 0); }
        }
        .pulse-dot {
          animation: pulse 2s infinite;
        }
        .video-poster:hover .play-btn {
          transform: scale(1.05);
        }
        @media (max-width: 860px) {
          .product-header { padding: 32px 24px !important; }
          .meta-grid { grid-template-columns: 1fr !important; gap: 24px !important; }
          .product-visual { aspectRatio: 4/3 !important; }
          .product-gallery { padding: 24px !important; }
          .gallery-grid { grid-template-columns: 1fr 1fr !important; }
          .product-ctas { padding: 24px !important; flexDirection: column; alignItems: stretch !important; gap: 12px; }
          .product-ctas > * { width: 100%; justifyContent: center; marginLeft: 0 !important; }
        }
        @media (max-width: 560px) {
          .gallery-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
