import Image from "next/image";
import Link from "next/link";
import CrystalCard from "@/components/CrystalCard";
import BlurText from "@/components/BlurText";
import GoldButton from "@/components/GoldButton";
import ScrollReveal from "@/components/ScrollReveal";
import AuroraBackground from "@/components/AuroraBackground";
import InstagramIcon from "@/components/InstagramIcon";
import { BOOKING } from "@/lib/booking";

/**
 * Events — single editable data array.
 *
 * When James sends event details, each event is one object added here.
 * Nothing else on the page changes. While the array is empty the section
 * renders its "dates coming soon" state — no placeholder copy is shown.
 */
type Event = {
  /** Display date, e.g. "14 March 2027" */
  date: string;
  /** Event title, e.g. "One Clear Fix Workshop" */
  title: string;
  /** Where it happens, e.g. "Oulton Hall Academy, Leeds" */
  location: string;
  /** One line on what happens and who it's for */
  description: string;
  /** Optional booking or enquiry link for this event */
  href?: string;
};

const EVENTS: Event[] = [];

export default function StoryPage() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative min-h-[65vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <Image
            src="/images/coaching/james-walking.jpg"
            alt="James Whitaker walking the course"
            fill
            className="object-cover object-center opacity-25 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/45" />
        </div>

        <div className="section-container relative z-10 text-center py-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-accent" />
            <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">The Story</span>
            <div className="w-8 h-[1px] bg-accent" />
          </div>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 text-white">
            <BlurText text="One Clear Fix Away" speed={50} delay={300} />
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-inter leading-relaxed">
            I rebuilt my life and my swing from zero, one thing at a time. That is where the
            method comes from — and where the next chapter of events starts.
          </p>
        </div>
      </section>

      {/* The narrative */}
      <section className="section-padding bg-black">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ScrollReveal direction="left">
              <CrystalCard className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-accent" />
                  <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">The Journey</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">
                  From The Hospital <br />
                  <span className="text-gray-500">Back To The Course</span>
                </h2>
                <div className="space-y-5 text-gray-400 font-inter leading-relaxed">
                  <p>
                    In 2009, my life changed forever. Diagnosed with epilepsy that required five
                    brain surgeries, I spent more time in hospitals than on golf courses.
                  </p>
                  <p>
                    Doctors gave me a 50/50 chance of returning to normal life. I was told to expect
                    memory problems, seizures, and a life limited by fear.
                  </p>
                  <p>
                    But I had a golf club in my hand and a fire in my belly.
                  </p>
                  <p>
                    Recovery was never about fixing everything at once. It was one day, one exercise,
                    one victory at a time — and the same principle is what I coach every golfer with.
                  </p>
                </div>
              </CrystalCard>
            </ScrollReveal>

            <div className="space-y-6">
              <ScrollReveal direction="right" delay={100}>
                <CrystalCard variant="gold" className="p-8" hover="glow">
                  <h3 className="text-2xl font-playfair font-bold mb-6 accent-gradient-text">The Journey</h3>
                  <div className="space-y-4">
                    {[
                      { year: "2009", title: "Diagnosis", desc: "Epilepsy treatment begins" },
                      { year: "2010", title: "First Surgery", desc: "Brain surgery #1" },
                      { year: "2011-2014", title: "Recovery", desc: "4 more brain surgeries, rehabilitation" },
                      { year: "2015", title: "Back to Golf", desc: "Returned to the course I love" },
                      { year: "2016-Present", title: "Coaching Career", desc: "PGA Professional at Oulton Hall Academy" },
                    ].map((item) => (
                      <div key={item.year} className="flex gap-3">
                        <span className="text-accent font-bold text-sm font-inter">{item.year}</span>
                        <div>
                          <p className="font-semibold text-sm text-white font-inter">{item.title}</p>
                          <p className="text-xs text-gray-500 font-inter">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CrystalCard>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={200}>
                <CrystalCard variant="green" className="p-6">
                  <h4 className="text-lg font-bold mb-3 font-playfair text-white">What I Learned</h4>
                  <ul className="space-y-2 text-sm text-gray-500 font-inter">
                    <li>• Progress beats perfection — one victory at a time</li>
                    <li>• Focus on what matters — one clear fix, not twenty thoughts</li>
                    <li>• Mental toughness is learnable</li>
                    <li>• Resilience is a practice, not a personality trait</li>
                  </ul>
                </CrystalCard>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={300}>
                <CrystalCard className="p-6">
                  <p className="text-lg text-gray-300 italic font-inter leading-relaxed">
                    &ldquo;I know what real adversity looks like. Your golf struggles? They don&apos;t
                    scare me. I&apos;ve faced brain surgery five times. If I can overcome that, you
                    can overcome your slice.&rdquo;
                  </p>
                  <p className="text-accent mt-3 font-bold font-playfair">— James Whitaker, PGA</p>
                </CrystalCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Events — data-driven, empty state until James sends dates */}
      <section id="events" className="section-padding bg-surface">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title font-playfair">Events</h2>
            <p className="section-subtitle font-inter">
              Workshops and coaching days at Oulton Hall Academy, Leeds.
            </p>
          </div>

          {EVENTS.length === 0 ? (
            <ScrollReveal>
              <CrystalCard variant="gold" className="p-10 text-center max-w-2xl mx-auto" hover="glow">
                <h3 className="text-2xl font-playfair font-bold text-white mb-3">New Dates Being Announced</h3>
                <p className="text-gray-400 font-inter leading-relaxed mb-8">
                  Follow @jwhitaker_golf for first access, or register your interest and I&apos;ll
                  send you the dates as soon as they&apos;re confirmed.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={BOOKING.EVENTS_WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-semibold hover:bg-accent-dark transition-colors font-inter"
                  >
                    Register Interest on WhatsApp
                  </a>
                  <a
                    href={BOOKING.EVENTS_EMAIL}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-accent text-accent hover:bg-accent hover:text-white transition-colors font-inter"
                  >
                    Register Interest by Email
                  </a>
                </div>
                <a
                  href="https://www.instagram.com/jwhitaker_golf/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 mt-6 text-sm text-gray-400 hover:text-accent transition-colors font-inter"
                >
                  <InstagramIcon size={16} /> @jwhitaker_golf
                </a>
              </CrystalCard>
            </ScrollReveal>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {EVENTS.map((event, index) => (
                <ScrollReveal key={event.title} delay={index * 80} className="h-full">
                  <CrystalCard variant="gold" className="p-7 h-full flex flex-col" hover="glow">
                    <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">{event.date}</span>
                    <h3 className="text-2xl font-playfair font-bold text-white mt-3 mb-2">{event.title}</h3>
                    <p className="text-sm text-gray-500 font-inter">{event.location}</p>
                    <p className="text-gray-400 font-inter mt-3 leading-relaxed">{event.description}</p>
                    <div className="mt-auto pt-6">
                      {event.href ? (
                        <GoldButton variant="primary" size="md" className="w-full" href={event.href} target="_blank" rel="noopener noreferrer">
                            Book This Event
                          </GoldButton>
                      ) : (
                        <GoldButton variant="secondary" size="md" className="w-full" href={BOOKING.EVENTS_WHATSAPP} target="_blank" rel="noopener noreferrer">
                            Register Interest
                          </GoldButton>
                      )}
                    </div>
                  </CrystalCard>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Final CTA — the three booking routes */}
      <section className="section-padding relative overflow-hidden">
        <AuroraBackground className="absolute inset-0" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-6 text-white">
              Start With One Clear Fix
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-inter">
              Whether you meet me at Oulton Hall, book a fitting, or coach online — one session
              is where it starts.
            </p>
          </ScrollReveal>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <GoldButton variant="primary" size="lg" pulse href={BOOKING.IN_PERSON} target="_blank" rel="noopener noreferrer">
                Book In Person Lesson
              </GoldButton>
            <GoldButton variant="secondary" size="lg" href={BOOKING.FITTING} target="_blank" rel="noopener noreferrer">
                Book Custom Fitting
              </GoldButton>
            <GoldButton variant="glass" size="lg" href={BOOKING.ONLINE} target="_blank" rel="noopener noreferrer">
                Book Online Lesson
              </GoldButton>
          </div>
          <ScrollReveal delay={200}>
            <p className="text-sm text-gray-500 mt-10 font-inter">
              <Link href="/about#method" className="hover:text-accent transition-colors">
                Read how the method works
              </Link>
            </p>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
