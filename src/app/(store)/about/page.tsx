import type { Metadata } from "next";
import Image from "@/components/ui/Img";
import Link from "next/link";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ArrowRight } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";

const founderNames = siteConfig.founders.map((f) => f.name).join(" & ");

export const metadata: Metadata = {
  title: `About Us — Founders ${founderNames}`,
  description: `${siteConfig.name} is a wholesale & retail sports nutrition store in ${siteConfig.contact.address.district}, Tamil Nadu, founded by ${founderNames}, selling 100% genuine supplements.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About ${siteConfig.name} — founded by ${founderNames}`,
    images: [{ url: siteConfig.founders[0].photo, width: 760, height: 950, alt: `${founderNames}, founders of ${siteConfig.name}` }],
  },
};

/** AboutPage + the founders as Person entities, linked to the Store defined in the store layout (#store). */
const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${siteConfig.url}/about`,
  name: `About ${siteConfig.name}`,
  about: {
    "@id": `${siteConfig.url}/#store`,
    founder: siteConfig.founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.title,
      image: `${siteConfig.url}${f.photo}`,
      worksFor: { "@id": `${siteConfig.url}/#store` },
    })),
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        highlight="PowerX"
        subtitle="Good nutrition. Better you. We help everyday lifters, athletes and gym owners get genuine supplements at honest prices."
        crumbs={[{ label: "About Us" }]}
      />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div data-reveal="left" className="space-y-5 text-zinc-300">
          <h2 className="font-display text-4xl text-white sm:text-5xl">
            Discipline today. <span className="text-fire-gradient">Stronger tomorrow.</span>
          </h2>
          <p>
            PowerX Nutrition started with one simple idea: every person who trains hard deserves supplements they can trust. Fake and expired products
            are everywhere — so we source only from brands and authorised distributors, check every batch, and sell with fresh expiry dates.
          </p>
          <p>
            From our store on CTH Road, Veppampattu, we serve lifters across Tiruvallur, Chennai and the rest of India — with wholesale pricing for gyms and
            resellers, and personal guidance for beginners who don&apos;t know where to start.
          </p>
          <p>
            Whether your goal is muscle gain, weight gain, fat loss, strength or overall wellness, we&apos;ll help you pick the right product — and nothing you
            don&apos;t need.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/shop" className="btn btn-red shine">Shop now <ArrowRight size={18} /></Link>
            <Link href="/contact" className="btn btn-ghost">Visit the store</Link>
          </div>
        </div>
        <div data-reveal="right" className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blood/30 to-gold/20 blur-2xl" />
          <Image
            src="/brand/supplement-guide.jpg"
            alt="PowerX Nutrition supplement guide — what each supplement does, when to take it and how it helps"
            width={1024}
            height={1536}
            sizes="(max-width: 1024px) 90vw, 40vw"
            className="relative rounded-3xl border border-white/10 shadow-2xl"
          />
        </div>
      </section>
      {/* Founders — light, formal "leadership" panel */}
      <section aria-labelledby="founders-heading" className="bg-[#f5f3ef] py-20 text-zinc-900">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b07800]">Leadership</p>
            <h2 id="founders-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Meet the founders of {siteConfig.name}
            </h2>
            <div className="mx-auto mt-5 h-px w-16 bg-[#b07800]" />
            <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {siteConfig.founders.map((f) => f.name).join(" and ")} started {siteConfig.name} in Veppampattu, Tiruvallur to bring 100% genuine
              supplements and honest guidance to every lifter.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:gap-12">
            {siteConfig.founders.map((f, i) => (
              <article
                key={f.photo}
                data-reveal={i === 0 ? "left" : "right"}
                itemScope
                itemType="https://schema.org/Person"
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_20px_50px_-25px_rgba(0,0,0,0.25)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#ece8e1_70%,#e2ddd4_100%)]">
                  <Image
                    src={f.photo}
                    alt={`${f.name} — ${f.title}, ${siteConfig.name}, Veppampattu, Tiruvallur`}
                    fill
                    sizes="(max-width: 640px) 92vw, 46vw"
                    className="object-contain object-bottom"
                    itemProp="image"
                  />
                </div>
                <div className="border-t border-zinc-200 p-6 text-center sm:p-8">
                  <h3 itemProp="name" className="text-2xl font-semibold tracking-tight text-zinc-900">{f.name}</h3>
                  <p itemProp="jobTitle" className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#b07800]">{f.title}</p>
                  <p itemProp="description" className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-zinc-600">{f.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <JsonLd data={aboutJsonLd} />
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <SectionHeading eyebrow="Our promise" title="What we" highlight="stand for" align="center" />
        <WhyChoose />
      </section>
    </>
  );
}
