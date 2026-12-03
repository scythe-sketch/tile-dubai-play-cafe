import { ArrowUpRight } from 'lucide-react';

export const DubrillionPromo = () => (
  <section id="dubrillion" className="section-band dark-section dub-promo-band">
    <div className="page-width">
      <a href="/dubrillion/" className="dub-promo">
        <div>
          <p className="hero-eyebrow">
            <span className="neon-square" /> daily dubai trivia
          </p>
          <h2>
            dubrillion<span className="text-primary">.</span>
          </h2>
          <p className="dub-promo-copy">
            7 dubai prompts a day, 25 seconds each. the rarer your answer, the higher you climb up the burj khalifa. free to play.
          </p>
        </div>
        <span className="dub-promo-cta">
          play dubrillion <ArrowUpRight />
        </span>
      </a>
    </div>
  </section>
);
