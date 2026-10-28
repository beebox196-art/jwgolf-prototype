import Image from "next/image";
import Link from "next/link";
import CrystalCard from "@/components/CrystalCard";
import BlurText from "@/components/BlurText";
import GoldButton from "@/components/GoldButton";
import ScrollReveal from "@/components/ScrollReveal";
import AuroraBackground from "@/components/AuroraBackground";
import { BOOKING } from "@/lib/booking";
import { PROS_CLAIM_ENABLED } from "@/lib/site-flags";

export default function LessonsPage() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute right-0 top-0 h-full w-full md:w-1/2 opacity-15 md:opacity-25">
          <Image
            src="/images/coaching/james-with-bag.jpg"
            alt="James Whitaker Golf Coaching"
            fill
            className="object-cover object-right grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="section-container relative z-10 text-center py-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-accent" />
            <span className="text-xs tracking-[0.3em] uppercase text-gray-500 font-inter">Services</span>
            <div className="w-8 h-[1px] bg-accent" />
          </div>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold mb-6 text-white">
            <BlurText text="Coaching Services" speed={50} delay={300} />
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-inter">
            From one-click swing analysis to complete game transformation — I&apos;ve got a plan for every golfer
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-black">
        <div className="section-container max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-6 text-white">
              Which Coaching Path Is Right For You?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed font-inter">
              My coaching philosophy is simple: <strong className="text-white">One clear fix at a time</strong>.
              Not twenty swing thoughts. Not overwhelming instruction. Just clarity,
              actionable steps, and measurable progress.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <CrystalCard className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-2xl mb-3 text-accent font-playfair font-bold">01</div>
                  <h3 className="font-bold text-accent mb-2 font-playfair">Proven</h3>
                  <p className="text-sm text-gray-400 font-inter">
                    {PROS_CLAIM_ENABLED
                      ? "50+ European Tour professionals have trusted me with their games"
                      : "Coaching built on Trackman data, not guesswork"}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-3 text-accent font-playfair font-bold">02</div>
                  <h3 className="font-bold text-accent mb-2 font-playfair">One Fix Method</h3>
                  <p className="text-sm text-gray-400 font-inter">
                    Not twenty swing thoughts. Just one clear instruction that works
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-3 text-accent font-playfair font-bold">03</div>
                  <h3 className="font-bold text-accent mb-2 font-playfair">Trackman Powered</h3>
                  <p className="text-sm text-gray-400 font-inter">
                    Data-driven coaching with the same technology the pros use
                  </p>
                </div>
              </div>

              <CrystalCard variant="gold" className="p-6">
                <p className="text-gray-300 italic font-inter">
                  &ldquo;I&apos;ve spent my entire career helping golfers improve — from absolute beginners
                  to club players. My goal is always the same: <strong>one clear fix, one victory at a time</strong>.&rdquo;
                </p>
                <p className="text-accent mt-2 font-bold font-playfair">— James Whitaker, PGA</p>
              </CrystalCard>
            </CrystalCard>
          </ScrollReveal>
        </div>
      </section>

      {/* Every Session Includes */}
      <section className="section-padding bg-surface">
        <div className="section-container max-w-4xl mx-auto">
          <div className="section-header">
            <h2 className="section-title font-playfair">Every Session Includes</h2>
            <p className="section-subtitle font-inter">
              Professional coaching from a PGA certified coach
            </p>
          </div>

          <ScrollReveal>
            <CrystalCard variant="gold" className="p-8" hover="glow">
              <h3 className="text-2xl font-playfair font-bold mb-6 text-accent">What Every Session Includes</h3>
              <ul className="space-y-2 text-sm text-gray-400 font-inter">
                <li>✓ Trackman-powered analysis</li>
                <li>✓ One clear fix teaching method</li>
                <li>✓ Personal practice plan</li>
                <li>✓ 48-hour turnaround on online coaching</li>
                <li>✓ Follow-up support</li>
              </ul>

              <p className="text-sm text-gray-500 mt-6 italic font-inter">
                * Group booking available. All sessions include your One Clear Fix.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <GoldButton variant="primary" size="md" className="w-full" href={BOOKING.IN_PERSON} target="_blank" rel="noopener noreferrer">
                    Book In Person
                  </GoldButton>
                <GoldButton variant="secondary" size="md" className="w-full" href={BOOKING.FITTING} target="_blank" rel="noopener noreferrer">
                    Book A Free Fitting
                  </GoldButton>
                <GoldButton variant="glass" size="md" className="w-full" href={BOOKING.ONLINE} target="_blank" rel="noopener noreferrer">
                    Book Online Lesson
                  </GoldButton>
              </div>
            </CrystalCard>
          </ScrollReveal>
        </div>
      </section>

      {/* In-Person Coaching */}
      <section id="inperson" className="section-padding bg-black">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ScrollReveal direction="left">
              <CrystalCard className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-accent" />
                  <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">In-Person Coaching</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-6">
                  Fix Your Swing <br />
                  <span className="text-accent">In One Session</span>
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                  Trackman-powered analysis. One clear takeaway. Real improvement.
                  <br /><br />
                  Your session includes comprehensive swing analysis, personal practice plan, and
                  follow-up support to ensure your fix sticks.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    { title: "Trackman Data", desc: "Ball speed, launch angle, spin rate, and more" },
                    { title: "High-Speed Video", desc: "Slow-motion analysis of your swing" },
                    { title: "One Clear Fix", desc: "One simple instruction you can apply immediately" },
                    { title: "Practice Plan", desc: "Drills to make the fix stick" },
                    { title: "Follow-Up", desc: "24-hour email support after your session" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 text-sm font-bold">
                        ✓
                      </div>
                      <div>
                        <span className="font-semibold text-white font-playfair">{item.title}</span>
                        <p className="text-sm text-gray-500 font-inter">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <CrystalCard variant="green" className="p-6">
                  <h3 className="text-xl font-bold mb-2 font-playfair text-white">Location: Leeds, Yorkshire</h3>
                  <p className="text-gray-500 text-sm font-inter">
                    Private coaching facility with Trackman, high-speed camera, and indoor/outdoor hitting areas.
                  </p>
                </CrystalCard>
              </CrystalCard>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100}>
              <CrystalCard variant="gold" className="p-8" hover="glow">
                <h3 className="text-2xl font-playfair font-bold mb-6 text-white">Book Your Session</h3>

                <p className="text-gray-400 mb-8 leading-relaxed font-inter">
                  Book straight into my live diary. 30-minute and 60-minute in-person lessons are
                  both there, and you pick the slot that suits you.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="p-4 bg-accent/10 rounded-xl border border-accent/30">
                    <h4 className="text-xl font-bold text-accent font-playfair">Individual Tuition</h4>
                    <p className="text-sm text-gray-400 font-inter">Hourly session with Trackman analysis</p>
                  </div>
                  <div className="p-4 bg-white/[0.02] rounded-xl border border-white/[0.08]">
                    <h4 className="text-xl font-bold text-white font-playfair">Half Hour Tuition</h4>
                    <p className="text-sm text-gray-500 font-inter">A focused half hour when you want one change, fast</p>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <GoldButton variant="primary" size="lg" className="w-full" href={BOOKING.IN_PERSON} target="_blank" rel="noopener noreferrer">
                      Book In Person Lesson
                    </GoldButton>
                </div>

                <p className="text-center text-sm text-gray-500 mt-4 font-inter">
                  Free swing assessment with any booking
                </p>
              </CrystalCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Online Coaching */}
      <section id="online" className="section-padding bg-surface">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ScrollReveal direction="left" className="order-2 lg:order-1">
              <CrystalCard className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-accent" />
                  <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">Online Coaching</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-6">
                  Professional Coaching <br />
                  <span className="text-accent">Anywhere You Are</span>
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                  Upload your swing. Get your One Clear Fix within 48 hours.
                  Professional coaching from anywhere in the world.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    { num: "1", title: "Record and upload", desc: "Book on Skillest, record your swing on your phone, and upload it there" },
                    { num: "2", title: "Detailed Analysis", desc: "I analyze your swing and identify one clear fix" },
                    { num: "3", title: "Personal Video Feedback", desc: "I record a custom video explaining your one fix" },
                    { num: "4", title: "Practice Plan", desc: "Drills and exercises to make the fix stick" },
                  ].map((item) => (
                    <div key={item.num} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 text-sm font-bold">
                        {item.num}
                      </div>
                      <div>
                        <span className="font-semibold text-white font-playfair">{item.title}</span>
                        <p className="text-sm text-gray-500 font-inter">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <GoldButton variant="primary" size="lg" className="w-full" href={BOOKING.ONLINE} target="_blank" rel="noopener noreferrer">
                      Book Online Lesson
                    </GoldButton>
                  <p className="text-center text-xs text-gray-500 mt-4 font-inter">
                    Online lessons are hosted on Skillest. Prefer to ask first?{" "}
                    <a
                      href={BOOKING.ONLINE_WHATSAPP}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-light underline underline-offset-4"
                    >
                      Message me on WhatsApp
                    </a>
                  </p>
                </div>
              </CrystalCard>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={200} className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-6">
                Online Coaching, <br />
                <span className="text-accent">Your Way</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                Perfect for golfers who can&apos;t travel or want flexible coaching from anywhere.
                Same high-quality instruction as in-person, delivered digitally.
              </p>

              <div className="space-y-4">
                <CrystalCard className="p-6">
                  <h4 className="text-xl font-bold text-white font-playfair">Online Coaching Session</h4>
                  <p className="text-sm text-gray-500 font-inter">
                    One clear fix, delivered via video. 48-hour turnaround.
                  </p>
                </CrystalCard>

                <CrystalCard variant="gold" className="p-6" hover="glow">
                  <h4 className="text-xl font-bold text-accent font-playfair">Ongoing Support</h4>
                  <p className="text-sm text-gray-500 font-inter">
                    Practice plans and follow-up support between sessions, so the fix sticks.
                  </p>
                </CrystalCard>
              </div>

              <CrystalCard variant="green" className="mt-6 p-4">
                <p className="text-sm text-gray-500 font-inter">
                  ✅ All online coaching includes one clear fix, video feedback, and practice plan
                </p>
              </CrystalCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Free Custom Fitting — segmented lead magnet */}
      <section id="fitting" className="section-padding bg-accent relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 60%)`,
          }}
        />
        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full bg-black/30 text-white text-xs tracking-[0.2em] uppercase mb-6 font-inter">
                Free Custom Fitting
              </span>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-6 text-white">
                Your Fitting Is Free.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-xl text-white/85 max-w-3xl mx-auto mb-8 leading-relaxed font-inter">
                The fitting is <strong className="text-white">free of charge</strong>. No fee and no catch — the right
                clubs are the point, so measuring you properly should never be the thing that puts you off.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left mb-10">
                <CrystalCard className="p-5">
                  <h4 className="font-bold text-white mb-2 font-playfair">What I Measure</h4>
                  <p className="text-sm text-white/80 font-inter">
                    Length, lie, loft, shaft flex &amp; weight, and grip — matched to your swing, not a size chart.
                  </p>
                </CrystalCard>
                <CrystalCard className="p-5">
                  <h4 className="font-bold text-white mb-2 font-playfair">Why It&apos;s Free</h4>
                  <p className="text-sm text-white/80 font-inter">
                    A proper fitting costs you nothing. The right set-up sells itself — I&apos;d rather
                    fit you properly than sell you the wrong clubs twice.
                  </p>
                </CrystalCard>
                <CrystalCard className="p-5">
                  <h4 className="font-bold text-white mb-2 font-playfair">Trackman Data</h4>
                  <p className="text-sm text-white/80 font-inter">
                    The same launch-monitor analysis the pros use, so your fitting is data-driven, not guesswork.
                  </p>
                </CrystalCard>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <GoldButton variant="primary" size="lg" pulse className="bg-black text-accent hover:bg-black/80" href={BOOKING.FITTING} target="_blank" rel="noopener noreferrer">
                  Book Your Free Fitting
                </GoldButton>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Custom Fitting */}
      <section className="section-padding bg-black">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <ScrollReveal direction="left">
              <CrystalCard className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-accent" />
                  <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">Custom Fitting</span>
                </div>
                <h2 className="text-3xl sm:text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-6">
                  The Same Fitting <br />
                  <span className="text-accent">The Pros Get — Free</span>
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                  {PROS_CLAIM_ENABLED
                    ? "50+ European Tour pros trust me with their clubs. Now it's your turn."
                    : "Now it's your turn."}
                  <br /><br />
                  I&apos;m a Titleist Certified Fitter with Trackman-certified equipment and
                  years of experience helping golfers of all levels find the perfect equipment.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    { title: "Trackman-Certified", desc: "Data-driven fitting with the industry standard" },
                    { title: "Titleist Fitting", desc: "Fitting background with Titleist and FootJoy" },
                    { title: "Complete Equipment Analysis", desc: "Driver, fairway woods, hybrids, irons, wedges, putter" },
                    { title: "Fitness Integration", desc: "How your body affects your equipment needs" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 text-sm font-bold">
                        ✓
                      </div>
                      <div>
                        <span className="font-semibold text-white font-playfair">{item.title}</span>
                        <p className="text-sm text-gray-500 font-inter">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CrystalCard>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={100}>
              <CrystalCard variant="gold" className="p-8" hover="glow">
                <h3 className="text-2xl font-playfair font-bold mb-6 text-white">What A Fitting Covers</h3>

                <div className="space-y-3 mb-8">
                  {[
                    { title: "Length", desc: "Total club length and how it sits at address" },
                    { title: "Lie", desc: "How the club sits when you address the ball" },
                    { title: "Loft", desc: "Loft matched to your speed and launch" },
                    { title: "Shaft Flex & Weight", desc: "Matched to your tempo and strength" },
                    { title: "Grip", desc: "Size and feel that suits your hands" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 text-sm font-bold">
                        ✓
                      </div>
                      <div>
                        <span className="font-semibold text-white font-playfair">{item.title}</span>
                        <p className="text-sm text-gray-500 font-inter">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <CrystalCard variant="green" className="p-4 mb-6">
                  <p className="text-sm text-gray-400 font-inter">
                    <span className="font-bold text-accent">✓</span> Free of charge — all fittings include Trackman data,
                    launch monitor analysis, and written report
                  </p>
                </CrystalCard>

                <div className="flex flex-col gap-3">
                  <GoldButton variant="primary" size="lg" className="w-full" href={BOOKING.FITTING} target="_blank" rel="noopener noreferrer">
                      Book A Free Fitting
                    </GoldButton>
                  <Link href="/custom-fitting">
                    <GoldButton variant="secondary" size="md" className="w-full">
                      See The Custom Fitting Page
                    </GoldButton>
                  </Link>
                </div>
              </CrystalCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Playing Lessons */}
      <section id="playing" className="section-padding bg-surface">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <ScrollReveal direction="left" className="order-2 lg:order-1">
              <CrystalCard className="p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-[1px] bg-accent" />
                  <span className="text-xs tracking-[0.3em] uppercase text-accent font-inter">Playing Lessons</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-6">
                  Learn On The <br />
                  <span className="text-accent">Course</span>
                </h2>
                <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                  Theory is important, but application is everything. Playing lessons
                  teach you how to take your swing changes to the course and handle
                  real-game situations with confidence.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    { title: "Course Management", desc: "Learn how to play smart, not just hard" },
                    { title: "Mental Game", desc: "How to handle pressure and bad shots" },
                    { title: "Shot Selection", desc: "When to take risks and when to play safe" },
                    { title: "One Clear Fix Application", desc: "Apply your current fix to real-game scenarios" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="text-accent text-2xl leading-none">✓</span>
                      <div>
                        <span className="font-semibold text-white font-playfair">{item.title}</span>
                        <p className="text-sm text-gray-500 font-inter">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>


                <div className="flex flex-col gap-3">
                  <Link href="/contact#playing">
                    <GoldButton variant="secondary" size="lg" className="w-full">
                      Book Playing Lesson
                    </GoldButton>
                  </Link>
                </div>
              </CrystalCard>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={200} className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-6">
                Going From <br />
                <span className="text-accent">Range to Course</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 leading-relaxed font-inter">
                Most golfers hit better balls on the range than they do on the course.
                Why? Because the course presents challenges that practice doesn&apos;t simulate.
              </p>

              <div className="space-y-4">
                <CrystalCard className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-white font-playfair">Typical Playing Lesson</h3>
                  <div className="space-y-2 text-sm text-gray-500 font-inter">
                    <p>• Warm-up and review of current swing thoughts</p>
                    <p>• Identify one clear fix for the round</p>
                    <p>• Play 9 holes with focused practice</p>
                    <p>• Real-time feedback on course management</p>
                    <p>• Post-round review and next steps</p>
                  </div>
                </CrystalCard>

                <CrystalCard className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-white font-playfair">What You Need</h3>
                  <div className="space-y-2 text-sm text-gray-500 font-inter">
                    <p>• Your own clubs (fitted, if possible)</p>
                    <p>• Golf balls and tees</p>
                    <p>• Weather-appropriate clothing</p>
                    <p>• Water and snacks</p>
                    <p>• Willingness to learn and apply new concepts</p>
                  </div>
                </CrystalCard>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-black">
        <div className="section-container max-w-3xl mx-auto">
          <div className="section-header mb-12">
            <h2 className="section-title font-playfair">Frequently Asked Questions</h2>
            <p className="section-subtitle font-inter">Everything you need to know about my coaching</p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Do I need to be a low handicap?", a: PROS_CLAIM_ENABLED ? "Not at all! I coach golfers of all abilities — from beginners to 50+ European Tour professionals. My One Clear Fix Method works for everyone." : "Not at all! I coach golfers of all abilities — from complete beginners to club players. My One Clear Fix Method works for everyone." },
              { q: "How quickly will I see improvement?", a: "Most golfers feel a difference sooner than they expect. The key is applying the one clear fix consistently in practice — with regular sessions that becomes measurable progress in your game." },
              { q: "Do you offer group lessons?", a: "Yes! I offer group lessons for clubs, societies, and corporate events. Please contact me for availability." },
              { q: "Where are in-person lessons held?", a: "Lessons are held at my private coaching facility in Leeds. I have both indoor and outdoor hitting areas with Trackman, high-speed cameras, and all the technology for comprehensive analysis." },
              { q: "What should I bring to my first lesson?", a: "Just your clubs, golf balls, and comfort. I'll provide everything else — including Trackman data, video analysis, and the One clear fix you need." },
              { q: "Can you help with mental game challenges?", a: "Absolutely. My epilepsy journey and recovery gave me unique insight into mental toughness and resilience. I incorporate mental game strategies into every coaching plan." },
            ].map((faq, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <details className="bg-surface-card rounded-xl overflow-hidden border border-white/[0.08] group">
                  <summary className="p-4 cursor-pointer flex justify-between items-center font-medium text-white hover:bg-white/[0.03] transition-colors font-playfair">
                    <span>{faq.q}</span>
                    <span className="group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="p-4 pt-0 text-gray-500 font-inter">{faq.a}</div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <AuroraBackground className="absolute inset-0" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-6 text-white">
              Ready To Fix Your Game?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-inter">
              Choose from in-person coaching in Leeds, online coaching from anywhere,
              or a free custom club fitting with the same technology the pros use.
            </p>
          </ScrollReveal>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <GoldButton variant="primary" size="lg" pulse href={BOOKING.IN_PERSON} target="_blank" rel="noopener noreferrer">
                Book In Person Lesson
              </GoldButton>
            <Link href="/contact#consultation">
              <GoldButton variant="glass" size="lg">
                Free Consultation
              </GoldButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}