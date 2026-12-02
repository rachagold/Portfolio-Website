import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { OrganicCurves } from '../components/OrganicCurves';

export function About() {
  return (
    <div className="w-full">
      {/* 50/50 Editorial Split Hero (danikabs.com/content/about/ inspired) */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-20 md:pt-12 md:pb-24">
        <AnimatedSection className="pb-6 border-b border-[#6B2822] mb-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
                Rachel Goldberg · RACHAGOLD
              </p>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#6B2822] leading-[0.92]">
                Artist <span className="font-editorial-italic text-[#2D1F1C]">Statement</span>
              </h1>
            </div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#2D1F1C]/65">
              Phnom Penh, Cambodia
            </span>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 50% — Uncropped Natural 2:3 Studio Portrait (661×991) */}
          <AnimatedSection direction="right" className="lg:col-span-5">
            <div className="aspect-[2/3] w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden border border-[#6B2822] bg-[#F3EEE8]">
              <img
                src="/images/about/rachel_photo.png"
                alt="Rachel Goldberg in her studio"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </AnimatedSection>

          {/* Right 50% — Editorial Artist Statement & Tightened Bio */}
          <AnimatedSection direction="left" delay={0.1} className="lg:col-span-7 space-y-10">
            <div className="space-y-6 tight-sans text-xl sm:text-2xl leading-[1.35] text-[#2D1F1C]">
              <p>
                My studio practice unfolds across two primary bodies of work:{' '}
                <Link
                  to="/portfolio/rusted-roams"
                  className="font-editorial-italic text-[#6B2822] underline underline-offset-4 decoration-1 hover:text-[#5E7A70] transition-colors"
                >
                  Rusted Roams
                </Link>
                , which explores architectural memory through saturated iron-oxide tones and
                luminous skies, and{' '}
                <Link
                  to="/portfolio/geo-graphics"
                  className="font-editorial-italic text-[#6B2822] underline underline-offset-4 decoration-1 hover:text-[#5E7A70] transition-colors"
                >
                  Geo Graphics
                </Link>
                , fusing crisp graphic geometries with observed landscapes so familiar scenes emerge
                through a different lens.
              </p>
              <p>
                Nothing goes to waste in my studio. Leftover paint from each canvas is repurposed
                into standalone studies of texture and composition, known as my{' '}
                <Link
                  to="/portfolio/excess-paint"
                  className="font-editorial-italic text-[#6B2822] underline underline-offset-4 decoration-1 hover:text-[#5E7A70] transition-colors"
                >
                  Excess Paint
                </Link>{' '}
                series.
              </p>
            </div>

            {/* Tightened 2-Paragraph Bio */}
            <div className="pt-8 border-t border-[#6B2822]/30">
              <h2 className="text-[11px] font-sans font-medium uppercase tracking-[0.22em] text-[#6B2822] mb-4">
                Biography
              </h2>
              <div className="space-y-4 tight-sans text-base text-[#2D1F1C]/80 leading-relaxed">
                <p>
                  Rachel Goldberg is an artist, industrial designer, and visual arts educator based
                  in Phnom Penh, Cambodia. She holds a Master of Science in Visual Art Education and
                  a Bachelor of Fine Arts in Industrial Design, spanning fine art, graphic design,
                  and teaching at international schools.
                </p>
                <p>
                  Having lived and worked across Cambodia, South Korea, and the United States, her
                  practice draws continually on how each place negotiates the tension between built
                  environments and the natural world.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Swiss 3-Column Hairline Index (replaces icon cards) */}
      <section className="bg-[#F3EEE8] border-t border-b border-[#6B2822]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#6B2822]/30">
              <div className="py-10 md:pr-10">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B2822]/70 mb-3">
                  01 / Education
                </p>
                <h3 className="font-display text-3xl text-[#6B2822] mb-3">Academic Training</h3>
                <p className="tight-sans text-sm text-[#2D1F1C]/80 leading-relaxed">
                  MS Visual Art Education
                  <br />
                  BFA Industrial Design
                </p>
              </div>

              <div className="py-10 md:px-10">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B2822]/70 mb-3">
                  02 / Geography
                </p>
                <h3 className="font-display text-3xl text-[#6B2822] mb-3">Places Lived</h3>
                <p className="tight-sans text-sm text-[#2D1F1C]/80 leading-relaxed">
                  Cambodia &middot; South Korea
                  <br />
                  United States
                </p>
              </div>

              <div className="py-10 md:pl-10">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B2822]/70 mb-3">
                  03 / Practice
                </p>
                <h3 className="font-display text-3xl text-[#6B2822] mb-3">Disciplines</h3>
                <p className="tight-sans text-sm text-[#2D1F1C]/80 leading-relaxed">
                  Painting &middot; Graphic &amp; Industrial Design
                  <br />
                  Visual Arts Education
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Commissions & Collaborations CTA Band */}
      <section className="relative overflow-hidden py-20 px-6">
        <OrganicCurves variant="light" className="opacity-65" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="rounded-3xl border border-[#6B2822] bg-[#F3EEE8]/90 p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B2822] mb-3">
                  Work Together
                </p>
                <h2 className="font-display text-4xl md:text-5xl text-[#2D1F1C] leading-[0.95] mb-4">
                  Commissions &amp;{' '}
                  <span className="font-editorial-italic text-[#6B2822]">Collaborations</span>
                </h2>
                <p className="tight-sans text-base text-[#2D1F1C]/80 leading-relaxed">
                  Looking for a custom painting based on a place or memory meaningful to you? Rachel
                  also collaborates on design projects, murals, and educational workshops.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#6B2822] hover:bg-[#531E19] text-[#F3EEE8] px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition-colors shrink-0 self-start lg:self-center"
              >
                Get in Touch <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
