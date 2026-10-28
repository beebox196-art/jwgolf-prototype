import Image from "next/image";
import Link from "next/link";
import CrystalCard from "@/components/CrystalCard";
import BlurText from "@/components/BlurText";
import GoldButton from "@/components/GoldButton";
import ScrollReveal from "@/components/ScrollReveal";
import LineIcon from "@/components/LineIcon";
import AuroraBackground from "@/components/AuroraBackground";
import { BOOKING } from "@/lib/booking";
import { PROS_CLAIM_ENABLED } from "@/lib/site-flags";

export default function CustomFittingPage() {
  return (
    <div className="flex-1">
      {/* Hero Section — image-led */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <Image
            src="/images/coaching/james-with-bag.jpg"
            alt="James Whitaker with his golf bag at Oulton Hall Academy"
            fill
            className="object-cover object-center opacity-25 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
        </div>

        <div className="section-container relative z-10 text-center py-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-accent" />
            <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">Custom Fitting · Free</span>
            <div className="w-8 h-[1px] bg-accent" />
          </div>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 text-white">
            <BlurText text="Clubs That Match Your Swing" speed={50} delay={300} />
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter leading-relaxed">
            A TrackMan fitting at Oulton Hall Academy, Leeds — free of charge. Every measurement
            matched to how you actually swing, not to a size chart.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <GoldButton variant="primary" size="lg" pulse href={BOOKING.FITTING} target="_blank" rel="noopener noreferrer">
                Book A Free Fitting
              </GoldButton>
            <Link href="/lessons">
              <GoldButton variant="glass" size="lg">
                See All Coaching
              </GoldButton>
            </Link>
          </div>
        </div>
      </section>

      {/* What gets measured */}
      <section className="section-padding bg-black">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title font-playfair">What We Measure</h2>
            <p className="section-subtitle font-inter">
              A fitting starts with data, not a catalogue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "Length",
                desc: "Total club length and how it sits at address — the starting point for everything else.",
              },
              {
                title: "Lie",
                desc: "How the club sits when you address the ball, and how that affects the strike you need.",
              },
              {
                title: "Loft",
                desc: "Loft matched to your ball speed and launch, so distance and accuracy move together.",
              },
              {
                title: "Shaft Flex & Weight",
                desc: "Matched to your tempo and strength, not to a chart of average swings.",
              },
              {
                title: "Grip",
                desc: "Size and feel that suit your hands, so the club does not fight you at address.",
              },
              {
                title: "TrackMan Data",
                desc: "Launch-monitor numbers throughout, so every recommendation is measured, not guessed.",
              },
            ].map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 80} className="h-full">
                <CrystalCard className="p-7 h-full" hover="glow">
                  <h3 className="text-xl font-playfair font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-sm text-gray-500 font-inter leading-relaxed">{item.desc}</p>
                </CrystalCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why it is free + credentials */}
      <section className="section-padding bg-surface">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ScrollReveal direction="left">
              <CrystalCard className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-accent" />
                  <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">Free Of Charge</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
                  The Fitting Is <br />
                  <span className="text-accent">Free Of Charge</span>
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                  A full 30-minute TrackMan fitting at Oulton Hall Academy, and it costs you
                  nothing. There is no fitting fee — the fitting is the service, not the upsell.
                </p>
                <ul className="space-y-3 text-gray-400 font-inter">
                  <li>✓ 30-minute TrackMan fitting at Oulton Hall Academy</li>
                  <li>✓ Every measurement matched to your swing</li>
                  <li>✓ Launch-monitor data and a written report</li>
                  <li>✓ A recommendation, not a sales pitch</li>
                </ul>
                <p className="text-sm text-gray-500 mt-8 italic font-inter leading-relaxed">
                  The right set-up sells itself. I&apos;d rather fit you properly than sell you
                  the wrong clubs twice — so measuring you costs nothing.
                </p>
              </CrystalCard>
            </ScrollReveal>

            <div className="space-y-6">
              <ScrollReveal direction="right" delay={100}>
                <CrystalCard variant="gold" className="p-8" hover="glow">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-[1px] bg-accent" />
                    <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">Equipment</span>
                  </div>
                  <h3 className="text-3xl font-playfair font-bold mb-4 text-white">Titleist Ambassador</h3>
                  <p className="text-gray-400 font-inter leading-relaxed">
                    Equipment expertise and fitting across the full Titleist and FootJoy range —
                    the same fitting background I bring to every club fitting.
                  </p>
                </CrystalCard>
              </ScrollReveal>

              {PROS_CLAIM_ENABLED && (
                <ScrollReveal direction="right" delay={200}>
                  <CrystalCard variant="gold" className="p-8" hover="glow">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-accent flex-shrink-0"><LineIcon name="trophy" /></span>
                      <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">Fitting Experience</span>
                    </div>
                    <h3 className="text-3xl font-playfair font-bold mb-4 text-white">50+ European Tour Pros Fitted</h3>
                    <p className="text-gray-400 font-inter leading-relaxed">
                      Trust from 50+ European Tour professionals who know the difference between
                      good and great fitting.
                    </p>
                  </CrystalCard>
                </ScrollReveal>
              )}

              <ScrollReveal direction="right" delay={300}>
                <CrystalCard variant="green" className="p-6">
                  <h4 className="text-lg font-bold mb-2 font-playfair text-white">Where It Happens</h4>
                  <p className="text-sm text-gray-500 font-inter">
                    Oulton Hall Academy, Leeds — TrackMan launch monitor, high-speed camera and
                    indoor and outdoor hitting areas.
                  </p>
                </CrystalCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <AuroraBackground className="absolute inset-0" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-6 text-white">
              Ready For Clubs That Fit?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-inter">
              Book a fitting at Oulton Hall Academy. It takes 30 minutes and it is free of charge.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <GoldButton variant="primary" size="lg" pulse href={BOOKING.FITTING} target="_blank" rel="noopener noreferrer">
                Book A Free Fitting
              </GoldButton>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
