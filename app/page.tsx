import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/components/sections/Hero';
import { TrustStrip, ServiceIndex, ServiceChapter, WasherShowcase, HowSteps, Pricing, Testimonials, Coverage } from '@/components/sections/Editorial';
import { AppShowcase } from '@/components/sections/Apps';
import Compare from '@/components/sections/Compare';
import HomeBooking from '@/components/sections/HomeBooking';
import LiquidEdge from '@/components/ui/LiquidEdge';
import { homePageCopy, site, services } from '@/content/site';

export const metadata: Metadata = { alternates: { canonical: site.url } };

export default function Home() {
  const { partner, booking } = homePageCopy;
  return (
    <>
      <Hero />
      <LiquidEdge />
      <TrustStrip />
      <ServiceIndex />
      {services.map((service, index) => <ServiceChapter key={service.slug} service={service} index={index} />)}
      <WasherShowcase />
      <HowSteps />
      <Compare />
      <Pricing />
      <Testimonials />
      <AppShowcase />
      <section className="partner-band theme-ice section" data-theme="ice">
        <div className="shell coverage-layout">
          <div data-reveal>
            <span className="eyebrow"><i />{partner.eyebrow}</span>
            <h2>{partner.title} <em>{partner.accent}</em></h2>
          </div>
          <Link className="button ink" href="/vendors">{partner.action}</Link>
        </div>
      </section>
      <Coverage />
      <section id="book" className="section booking-section theme-navy" data-theme="navy">
        <div className="shell">
          <div className="pickup-panel">
            <div className="pickup-copy" data-reveal>
              <span className="eyebrow"><i />{booking.eyebrow}</span>
              <h2>{booking.title} <em>{booking.accent}</em></h2>
              <p className="lead">{booking.lead}</p>
              <div className="pickup-photo" aria-hidden="true">
                <Image src="/images/laundry.webp" alt="" fill sizes="(min-width: 1200px) 450px, (min-width: 768px) 32vw, 1px" />
              </div>
            </div>
            <HomeBooking />
          </div>
        </div>
      </section>
    </>
  );
}
