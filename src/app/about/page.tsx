import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Verse2Impress was born at the intersection of faith and fashion. Discover the story, mission, and values behind the brand.",
  openGraph: {
    title: `Our Story | ${siteConfig.name}`,
    description: "Premium faith-inspired streetwear rooted in Scripture. Learn about the brand behind the movement.",
  },
};

const values = [
  {
    number: "01",
    title: "Authenticity",
    description:
      "We don't manufacture faith — we express it. Every piece is rooted in genuine belief and built with integrity from concept to delivery.",
  },
  {
    number: "02",
    title: "Excellence",
    description:
      "God deserves our best, and so do you. We use premium materials, rigorous quality control, and intentional design on every single piece.",
  },
  {
    number: "03",
    title: "Purpose",
    description:
      "Clothing is communication. Every V2I piece is designed to start conversations, spark curiosity, and open doors for faith to be shared.",
  },
  {
    number: "04",
    title: "Community",
    description:
      "We are not just a brand — we are a movement of believers who refuse to separate their faith from their identity, culture, or style.",
  },
  {
    number: "05",
    title: "Scripture",
    description:
      "The Word is our foundation. Every collection begins with Scripture — not a trend, not a market gap, but the living, breathing Word of God.",
  },
  {
    number: "06",
    title: "Impact",
    description:
      "We give back. A portion of every sale goes toward faith-based youth programs and community development initiatives.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-black">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/80 to-brand-black" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-6 h-px bg-brand-gold" />
            <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
              Our Story
            </span>
            <div className="w-6 h-px bg-brand-gold" />
          </div>
          <h1 className="font-montserrat text-5xl sm:text-6xl lg:text-7xl font-black text-brand-white uppercase tracking-tight mb-6">
            Built on the
            <br />
            <span className="gold-text">Word.</span>
          </h1>
          <p className="font-inter text-lg text-brand-white/60 leading-relaxed max-w-2xl mx-auto">
            Verse2Impress was born at the intersection of two things we refuse to separate: genuine faith and premium fashion.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-px bg-brand-gold" />
                <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
                  The Beginning
                </span>
              </div>
              <h2 className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight mb-6">
                A Frustration Became a Calling
              </h2>
              <div className="space-y-4 font-inter text-base text-brand-white/60 leading-relaxed">
                <p>
                  The founder of Verse2Impress walked into a Christian clothing store and walked right back out. The quality was lacking. The design was dated. The message was loud in all the wrong ways.
                </p>
                <p>
                  The question became: <em className="text-brand-white/80">why can&apos;t faith wear well?</em>
                </p>
                <p>
                  There was a generation of believers who loved God deeply and loved fashion equally. They wanted to represent their faith — but not at the cost of their aesthetic. V2I became the answer.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80"
                alt="Verse2Impress brand story"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/30 to-transparent" />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="border border-white/5 p-10 hover:border-brand-gold/20 transition-colors">
              <p className="font-montserrat text-xs font-bold text-brand-gold/50 tracking-widest uppercase mb-4">
                Our Mission
              </p>
              <h3 className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mb-4">
                Equip Believers to Represent Their Faith at the Highest Level
              </h3>
              <p className="font-inter text-sm text-brand-white/50 leading-relaxed">
                We create premium, fashion-forward apparel that allows people of faith to wear their beliefs with confidence, style, and purpose — without compromising either.
              </p>
            </div>
            <div className="border border-white/5 p-10 hover:border-brand-gold/20 transition-colors">
              <p className="font-montserrat text-xs font-bold text-brand-gold/50 tracking-widest uppercase mb-4">
                Our Vision
              </p>
              <h3 className="font-montserrat text-xl font-black text-brand-white uppercase tracking-tight mb-4">
                Faith as the Standard for Excellence in Every Sphere
              </h3>
              <p className="font-inter text-sm text-brand-white/50 leading-relaxed">
                We envision a world where faith-inspired brands set the standard for premium quality — where &quot;Christian clothing&quot; no longer means cheap, but represents the very best in craftsmanship and design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-6 h-px bg-brand-gold" />
              <span className="font-montserrat text-xs font-semibold tracking-[0.3em] text-brand-gold uppercase">
                Core Values
              </span>
              <div className="w-6 h-px bg-brand-gold" />
            </div>
            <h2 className="font-montserrat text-3xl sm:text-4xl font-black text-brand-white uppercase tracking-tight">
              What We Stand On
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <div
                key={value.number}
                className="border border-white/5 p-8 hover:border-brand-gold/20 transition-colors group"
              >
                <p className="font-montserrat text-2xl font-black text-brand-gold/20 group-hover:text-brand-gold/40 transition-colors mb-4">
                  {value.number}
                </p>
                <h3 className="font-montserrat text-sm font-black text-brand-white uppercase tracking-wider mb-3">
                  {value.title}
                </h3>
                <p className="font-inter text-sm text-brand-white/50 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scripture */}
      <section className="py-20 lg:py-28 bg-brand-black text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-brand-gold/10 font-montserrat text-[100px] leading-none font-black select-none -mb-6">&ldquo;</div>
          <blockquote className="font-montserrat text-xl sm:text-2xl font-light text-brand-white leading-relaxed italic mb-6">
            Whatever you do, do it heartily, as to the Lord and not to men.
          </blockquote>
          <cite className="not-italic font-montserrat text-sm font-bold text-brand-gold tracking-widest uppercase">
            Colossians 3:23
          </cite>
        </div>
      </section>
    </div>
  );
}
