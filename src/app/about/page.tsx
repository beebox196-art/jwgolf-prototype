import Image from "next/image";
import Link from "next/link";
import CrystalCard from "@/components/CrystalCard";
import BlurText from "@/components/BlurText";
import GoldButton from "@/components/GoldButton";
import ScrollReveal from "@/components/ScrollReveal";
import AuroraBackground from "@/components/AuroraBackground";
import { BOOKING } from "@/lib/booking";
import { PROS_CLAIM_ENABLED } from "@/lib/site-flags";

export default function AboutPage() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-black">
        {/* Portrait — James's profile cutout, placed on the right and faded into
            the black so it sits as a photographic presence rather than a sticker. */}
        <div className="absolute right-0 bottom-0 h-full w-full md:w-[55%] flex items-end justify-center md:justify-end pointer-events-none">
          <Image
            src="/images/profile/james-profile.png"
            alt="James Whitaker, PGA Professional"
            width={720}
            height={686}
            className="h-[85%] md:h-[92%] w-auto object-contain object-bottom grayscale opacity-40 md:opacity-70 translate-x-[6%]"
            priority
          />
          {/* Stronger fade on desktop so the figure melts into the black and the
              copy column keeps a clean edge to run into. */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/40 md:via-black/55 md:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="section-container relative z-10 py-20">
          <div className="md:max-w-[58%]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-accent" />
              <span className="text-xs tracking-[0.3em] uppercase text-gray-500 font-inter">About</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold mb-6 text-white">
              <BlurText text="James Whitaker, PGA" speed={50} delay={300} />
            </h1>
            {/* Was nested <p><p>…</p></p> — invalid HTML that React was silently
                repairing. Flattened to a single paragraph. */}
            <p className="text-lg sm:text-xl text-gray-400 max-w-xl font-inter leading-relaxed">
              PGA Professional at Oulton Hall Academy — building better golfers, one clear fix at a time.
            </p>
          </div>
        </div>
      </section>

      {/* The One Clear Fix Method */}
      <section id="method" className="section-padding bg-black">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ScrollReveal direction="left">
              <CrystalCard className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-accent" />
                  <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">The Method</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
                  One Clear Fix. <br />
                  <span className="text-gray-500">Not Twenty.</span>
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                  Most golf coaching overwhelms you with too many swing thoughts, conflicting advice,
                  and no clear path to improvement.
                </p>
                <p className="text-lg text-gray-500 mb-8 leading-relaxed font-inter">
                  My approach is different. I believe golf is complicated enough. You don&apos;t need
                  more information—you need clarity.
                </p>

                <CrystalCard className="p-6 bg-white/[0.02]">
                  <h3 className="text-2xl font-playfair font-bold mb-4">The Philosophy</h3>
                  <p className="text-gray-400 mb-6 font-inter">
                    My recovery was never about fixing everything at once — it was about one day,
                    one exercise, one victory at a time. That is where this method comes from.
                  </p>
                  <Link href="/story">
                    <GoldButton variant="secondary" size="md" className="w-full">
                      Read The Full Story
                    </GoldButton>
                  </Link>
                </CrystalCard>
              </CrystalCard>
            </ScrollReveal>

            <div className="space-y-6">
              <ScrollReveal direction="right" delay={100}>
                <CrystalCard variant="gold" className="p-8" hover="glow">
                  <h3 className="text-2xl font-playfair font-bold mb-6 accent-gradient-text">How It Works</h3>

                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xl flex-shrink-0 font-bold font-inter">
                        1
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2 font-playfair">Identify The Issue</h4>
                        <p className="text-gray-500 text-sm font-inter">
                          No guesswork. I use Trackman data, high-speed video, and my experience
                          to identify the single most important thing holding your game back.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xl flex-shrink-0 font-bold font-inter">
                        2
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2 font-playfair">One Clear Fix</h4>
                        <p className="text-gray-500 text-sm font-inter">
                          Not twenty swing thoughts. One simple, actionable instruction you can
                          immediately apply. Something that sticks and actually works.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xl flex-shrink-0 font-bold font-inter">
                        3
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2 font-playfair">Practice SMART</h4>
                        <p className="text-gray-500 text-sm font-inter">
                          Not just drills. A structured practice plan that builds muscle memory
                          and makes the fix stick under pressure.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent text-xl flex-shrink-0 font-bold font-inter">
                        4
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-2 font-playfair">Progress, Not Perfection</h4>
                        <p className="text-gray-500 text-sm font-inter">
                          One day, one fix, one victory at a time. Measurable, visible progress
                          that builds confidence and momentum.
                        </p>
                      </div>
                    </div>
                  </div>
                </CrystalCard>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={200}>
                <CrystalCard variant="green" className="p-6">
                  <h4 className="text-lg font-bold mb-3 font-playfair text-white">The Result?</h4>
                  <p className="text-gray-400 text-sm leading-relaxed font-inter">
                    Golfers go from overwhelmed to focused. Confused to clear. Stuck to progress.
                    And it happens faster than you think.
                  </p>
                </CrystalCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Story — long-form narrative lives on /story */}
      <section id="story" className="section-padding relative overflow-hidden">
        <AuroraBackground className="absolute inset-0" />

        <div className="section-container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-8 h-[1px] bg-accent" />
                <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">The Story</span>
                <div className="w-8 h-[1px] bg-accent" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
                <span className="accent-gradient-text">One Clear Fix</span><br />
                <span className="text-white">Came From Somewhere</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-inter mb-10">
                The method did not come from a manual. It came from rebuilding a life and a swing
                one day, one thing at a time — and then coaching other golfers the same way.
                The full story has its own page now, alongside the events I&apos;m bringing to Leeds next year.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <Link href="/story">
                <GoldButton variant="primary" size="lg" pulse>
                  Read The Full Story
                </GoldButton>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Career Highlights */}
      <section className="section-padding bg-black">
        <div className="section-container">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-accent" />
            <span className="text-xs tracking-[0.3em] uppercase text-gray-500 font-inter">Credentials</span>
            <div className="w-8 h-[1px] bg-accent" />
          </div>
          <div className="section-header">
            <h2 className="section-title font-playfair">Career Highlights</h2>
            <p className="section-subtitle font-inter">
              The credentials the pros trust
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal className="h-full">
              <CrystalCard className="p-7 h-full flex flex-col" hover="glow">
                <span className="text-sm font-playfair font-bold text-accent/70 tracking-widest mb-4">01</span>
                <h3 className="text-2xl font-playfair font-bold mb-3 text-white">PGA Professional</h3>
                <p className="text-base text-gray-400 leading-relaxed mb-3 font-inter">
                  Certified by the Professional Golfers&apos; Association, University of Birmingham graduate.
                </p>
                <p className="text-sm text-accent mt-auto font-inter">Coaching in person at Oulton Hall Academy</p>
              </CrystalCard>
            </ScrollReveal>

            <ScrollReveal delay={100} className="h-full">
              <CrystalCard className="p-7 h-full flex flex-col" hover="glow">
                <span className="text-sm font-playfair font-bold text-accent/70 tracking-widest mb-4">02</span>
                <h3 className="text-2xl font-playfair font-bold mb-3 text-white">Oulton Hall Academy</h3>
                <p className="text-base text-gray-400 leading-relaxed mb-3 font-inter">
                  Head of Academy at my home venue in Leeds — TrackMan data, high-speed video and
                  indoor and outdoor hitting areas.
                </p>
                <p className="text-sm text-accent mt-auto font-inter">Lessons, fittings and events all happen here</p>
              </CrystalCard>
            </ScrollReveal>

            <ScrollReveal delay={200} className="h-full">
              <CrystalCard className="p-7 h-full flex flex-col" hover="glow">
                <span className="text-sm font-playfair font-bold text-accent/70 tracking-widest mb-4">03</span>
                <h3 className="text-2xl font-playfair font-bold mb-3 text-white">Equipment Expert</h3>
                <p className="text-base text-gray-400 leading-relaxed mb-3 font-inter">
                  TrackMan-certified club fitting — driver, fairway woods, hybrids, irons, wedges and putter,
                  matched to your swing rather than a size chart.
                </p>
                <p className="text-sm text-accent mt-auto font-inter">
                  <Link href="/custom-fitting" className="hover:text-accent-light transition-colors">
                    See the Custom Fitting page
                  </Link>
                </p>
              </CrystalCard>
            </ScrollReveal>

            <ScrollReveal delay={100} className="h-full">
              <CrystalCard className="p-7 h-full flex flex-col" hover="glow">
                <span className="text-sm font-playfair font-bold text-accent/70 tracking-widest mb-4">04</span>
                <h3 className="text-2xl font-playfair font-bold mb-3 text-white">Published Writer</h3>
                <p className="text-base text-gray-400 leading-relaxed mb-3 font-inter">
                  Featured in Today&apos;s Golfer, National Club Golfer, and golf tip videos for Golfshake.com
                </p>
              </CrystalCard>
            </ScrollReveal>

            {PROS_CLAIM_ENABLED && (
              <ScrollReveal delay={200} className="h-full">
                <CrystalCard className="p-7 h-full flex flex-col" hover="glow">
                  <span className="text-sm font-playfair font-bold text-accent/70 tracking-widest mb-4">05</span>
                  <h3 className="text-2xl font-playfair font-bold mb-3 text-white">50+ European Tour Pros Fitted</h3>
                  <p className="text-base text-gray-400 leading-relaxed mb-3 font-inter">
                    Trust from 50+ European Tour professionals who know the difference between good and great fitting.
                  </p>
                  <p className="text-sm text-accent mt-auto font-inter">TrackMan-certified equipment analysis</p>
                </CrystalCard>
              </ScrollReveal>
            )}

            <ScrollReveal delay={300} className="h-full">
              <CrystalCard className="p-7 h-full flex flex-col" hover="glow">
                <span className="text-sm font-playfair font-bold text-accent/70 tracking-widest mb-4">06</span>
                <h3 className="text-2xl font-playfair font-bold mb-3 text-white">Swing Specialist</h3>
                <p className="text-base text-gray-400 leading-relaxed mb-3 font-inter">
                  Modern teaching methods from tee to green.
                </p>
                <p className="text-sm text-accent mt-auto font-inter">Session by session tuition available</p>
              </CrystalCard>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <CrystalCard variant="gold" className="mt-10 p-6 text-center" hover="glow">
              <p className="text-sm text-accent font-bold font-inter tracking-wider uppercase mb-3">Previously</p>
              <p className="text-gray-400 font-inter leading-relaxed">
                The Belfry · Moor Allerton &amp; Howley Hall · Leeds &amp; District Union Head Coach
              </p>
            </CrystalCard>
          </ScrollReveal>

          {PROS_CLAIM_ENABLED && (
            <ScrollReveal>
              <CrystalCard variant="gold" className="mt-12 p-8 text-center" hover="glow">
                <h3 className="text-2xl font-playfair font-bold mb-4 text-accent">Why Tour Pros Trust Me</h3>
                <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed font-inter">
                  European Tour professionals know that equipment is everything. When they trust me with their clubs,
                  it&apos;s because I deliver the same precision, attention to detail, and results that they expect.
                </p>
              </CrystalCard>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Statement */}
      <section className="section-padding relative overflow-hidden">
        <AuroraBackground className="absolute inset-0" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-8 text-white">
              One Clear Fix At A Time
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed font-inter">
              That&apos;s my coaching philosophy. That&apos;s my process. That&apos;s exactly how one clear fix at a time
              turns into a better game.
              professionals to trust me with their game.
            </p>
          </ScrollReveal>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GoldButton variant="primary" size="lg" pulse href={BOOKING.IN_PERSON} target="_blank" rel="noopener noreferrer">
                Book Your Session
              </GoldButton>
            <Link href="/story">
              <GoldButton variant="glass" size="lg">
                Read My Story
              </GoldButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}