/* Hero: the photo in the centre, your name floating across it.
   - the name sits at chest height, below the face, at every screen size
   - under it: title and headline (your About quote), availability and buttons
   The photo / video is <HeroBackground /> (page level).

   Intro   the letters fly in one by one; the rest follows.
   Idle    the letters float in a slow wave and the name tilts toward the
           mouse; a letter under the mouse lifts.
   Scroll  the page is held in place for one screen of scrolling: the
           letters of the name scatter one by one, outer letters first, and
           the title and headline slide off word by word. That leaves the
           photo clear while it zooms. */
import { Fragment, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { about, profile } from '../data/content.js';
import { Button, Pulse, Section } from './ui.jsx';
import { pointer } from '../motion/hooks.js';
import { Loop } from '../motion/primitives.jsx';
import { useCalm, useGatedScroll, useMotionMode } from '../motion/MotionRoot.jsx';
import { calm as calmOf, ease, spring, timed } from '../motion/presets.js';

/* Headline: the About quote without its quotation marks, three words per line */
const QUOTE_WORDS = about.quote.replace(/[“”"]/g, '').trim().split(/\s+/);
const HEADLINE = [0, 1, 2].map((i) => QUOTE_WORDS.slice(i * 3, i === 2 ? undefined : i * 3 + 3).join(' '));

const slideIn = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 1.1, ease: ease.outExpo } }
};
const riseIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: ease.outExpo } }
};

export default function Hero({ sectionRef }) {
  const { intro } = useMotionMode();
  const calm = useCalm();
  const state = intro ? 'show' : 'hidden';
  const play = (variants, i = 0, stagger = 0.08, delay = 0) => ({
    'data-m': '',
    variants: timed(calm ? calmOf(variants) : variants, stagger, delay),
    custom: i,
    initial: 'hidden',
    animate: state
  });

  /* Scroll: drives the letters, the words and the buttons */
  const progress = useGatedScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const smooth = useSpring(progress, spring.scrub);
  const sink = useTransform(smooth, [0, 0.45], ['0%', '60%']);
  const fadeOut = useTransform(smooth, [0, 0.4], [1, 0]);
  const aboutFade = useTransform(smooth, [0.3, 0.55], [1, 0]);     // takes the red bar along with the words
  const footShown = useTransform(fadeOut, (v) => (v < 0.02 ? 'hidden' : 'visible'));     // no clicks on invisible buttons

  return (
    <Section plain sectionRef={sectionRef} className="hero" id="top" labelledBy="hero-title" bg="bg">
      {/* data-theme="dark": the landing page is always the dark poster, in either theme */}
      <motion.div className="hero__stage" data-theme="dark">
        <h1 id="hero-title" className="hero__name">
          <span className="sr-only">{profile.name}</span>
          <FloatingName play={play} scroll={smooth} />
        </h1>

        <div className="hero__foot">
          <motion.div className="hero__about" style={{ opacity: aboutFade }}>
            <motion.p className="hero__title" {...play(riseIn, 0, 0, 1.1)}>
              <span className="sr-only">{profile.kicker}</span>
              <span aria-hidden="true"><ScrollWords text={profile.kicker} scroll={smooth} from={0.04} /></span>
            </motion.p>
            <p className="hero__headline">
              <span className="sr-only">{about.quote}</span>
              {HEADLINE.map((line, i) => (
                <motion.span key={line} className="block" aria-hidden="true" {...play(slideIn, i, 0.1, 1.2)}>
                  <ScrollWords text={line} scroll={smooth} from={0.1 + i * 0.07} />
                </motion.span>
              ))}
            </p>
          </motion.div>
          <motion.div className="hero__cta" style={{ opacity: fadeOut, y: sink, visibility: footShown }}>
            <motion.p className="hero__status" {...play(riseIn, 0, 0, 1.3)}><Pulse /> {profile.status}</motion.p>
            <motion.div className="hero__actions" {...play(riseIn, 0, 0, 1.4)}>
              <Button href="#projects" solid arrow="↓">View Projects</Button>
              <Button href="#contact" arrow="→">Get in Touch</Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}

/* ---------- Floating name ----------
   Four nested layers per letter, so the movements never fight over one
   transform: scatter (scroll) > fly-in (variants) > endless wave (Loop) > lift under the mouse. */
const letterIn = {
  hidden: { opacity: 0, y: '90%', rotateX: -80, scale: 0.7 },
  show: { opacity: 1, y: '0%', rotateX: 0, scale: 1, transition: { duration: 1.2, ease: ease.outExpo } }
};
const WORDS = [profile.first, ...profile.initials.split(' ')];

function FloatingName({ play, scroll }) {
  const { full, fine } = useMotionMode();
  const rotateX = useSpring(0, spring.soft);
  const rotateY = useSpring(0, spring.soft);

  useEffect(() => {
    if (!full || !fine) return undefined;
    const tilt = () => {
      if (!pointer.seen) return;
      rotateY.set((pointer.x.get() / window.innerWidth - 0.5) * 16);     // ±8°
      rotateX.set((0.5 - pointer.y.get() / window.innerHeight) * 12);    // ±6°
    };
    const offs = [pointer.x.on('change', tilt), pointer.y.on('change', tilt)];
    return () => offs.forEach((off) => off());
  }, [full, fine, rotateX, rotateY]);

  let n = 0;
  return (
    <motion.span className="hero__float" style={{ rotateX, rotateY, transformPerspective: 1100 }} aria-hidden="true">
      {WORDS.map((word, w) => (
        <span key={w} className={`hero__word${w ? ' hero__word--initial' : ''}`}>
          {[...word].map((char) => {
            const i = n++;
            return (
              <ScatterLetter key={i} index={i} scroll={scroll}>
                <motion.span className="hero__letter" {...play(letterIn, i, 0.07, 0.3)}>
                  <Loop
                    className="hero__letter"
                    animate={{ y: ['0em', '-0.09em', '0em', '0.05em', '0em'], rotate: [0, -1.2, 0, 1.2, 0] }}
                    transition={{ duration: 5, ease: 'easeInOut', delay: 1.6 + i * 0.18 }}
                  >
                    <motion.span className="hero__letter" whileHover={{ y: '-0.14em', scale: 1.08 }} transition={spring.soft}>{char}</motion.span>
                  </Loop>
                </motion.span>
              </ScatterLetter>
            );
          })}
        </span>
      ))}
    </motion.span>
  );
}

/* Scroll: a letter flies outward and down past the body (never up across the
   face), turning and growing. Outer letters leave first, the middle one last. */
const LETTERS = WORDS.join('').length;
function ScatterLetter({ index, scroll, children }) {
  const side = index / (LETTERS - 1) * 2 - 1;                  // -1 left end … 1 right end
  const start = 0.04 + (1 - Math.abs(side)) * 0.26;
  const range = [start, start + 0.42];
  const x = useTransform(scroll, range, ['0vw', `${(side * 55).toFixed(1)}vw`]);
  const y = useTransform(scroll, range, ['0vh', `${index % 2 ? 62 : 48}vh`]);
  const rotate = useTransform(scroll, range, [0, (side < 0 ? -1 : 1) * (50 + (index % 3) * 35)]);
  const scale = useTransform(scroll, range, [1, 1.5]);
  const opacity = useTransform(scroll, [start + 0.22, start + 0.42], [1, 0]);
  return <motion.span className="hero__letter" style={{ x, y, rotate, scale, opacity }}>{children}</motion.span>;
}

/* Scroll: the words of a line slide off to the left one after another */
function ScrollWords({ text, scroll, from }) {
  return text.split(' ').map((word, i) => (
    <Fragment key={i}>{i > 0 && ' '}<ScrollWord scroll={scroll} start={from + i * 0.05}>{word}</ScrollWord></Fragment>
  ));
}
function ScrollWord({ scroll, start, children }) {
  const x = useTransform(scroll, [start, start + 0.3], ['0vw', '-45vw']);
  const skewX = useTransform(scroll, [start, start + 0.12], [0, 14]);
  const opacity = useTransform(scroll, [start + 0.08, start + 0.28], [1, 0]);
  return <motion.span className="inline-block" style={{ x, skewX, opacity }}>{children}</motion.span>;
}
