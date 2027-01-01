import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import useChapterObserver from '../../hooks/useChapterObserver';
import chaptersData from '../../data/chapters';
import SakuraGrowth from '../shared/SakuraGrowth';
import MangaSpread from '../ui/MangaSpread';
import SectionLabel from '../ui/SectionLabel';

// Chapter 05 — PROJECT ARC. Evidence first: two live case files, then a
// quiet index of smaller builds. Claims are limited to what the repositories
// and live pages actually contain. No usage numbers.

const READMYBOOK_LINKS = [
  { label: 'Live app', href: 'https://read-my-book-plum.vercel.app/' },
  { label: 'Source', href: 'https://github.com/RameezHiro/Read-My-Book' },
];

const LASTLIGHT_LINKS = [
  { label: 'Live demo', href: 'https://last-light-seven.vercel.app/' },
];

const DECODE_LINKS = [
  { label: 'Live workspace', href: 'https://decodeai-jet.vercel.app' },
  { label: 'Source', href: 'https://github.com/RameezHiro/Decodeai' },
  {
    label: 'API tests',
    href: 'https://github.com/RameezHiro/Decodeai/blob/main/backend/tests/test_api.py',
  },
];

const RECORDS = [
  {
    index: '03',
    name: 'Decode AI',
    kind: 'React + FastAPI · live workspace',
    note: 'An image-explanation workspace: upload a picture, ask a question, and get a structured lesson plus a short practice quiz.',
    links: DECODE_LINKS,
  },
  {
    index: '04',
    name: 'California Housing',
    kind: 'ML notebook · work in progress',
    note: 'Regression study on census data: EDA, ratio-based feature engineering, and three regressors.',
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/RameezHiro/California-Housing-Prices',
      },
    ],
  },
  {
    index: '05',
    name: 'Task Manager',
    kind: 'FastAPI · live API docs',
    note: 'CRUD API with auth, task filtering, SQLite persistence, and a Render deployment descriptor.',
    links: [
      {
        label: 'API docs',
        href: 'https://task-manager-f13j.onrender.com/docs',
      },
      {
        label: 'Source',
        href: 'https://github.com/RameezHiro/Task-Manager',
      },
    ],
  },
  {
    index: '06',
    name: 'ML Pipelines & Algorithms',
    kind: 'Notebook collection',
    note: 'Notebook trail: gradient descent from scratch, EDA, regression, and scikit-learn pipelines.',
    links: [
      {
        label: 'Repository',
        href: 'https://github.com/RameezHiro/Machine-Learning-Portfolio',
      },
    ],
  },
  {
    index: '07',
    name: 'ShelfScribe',
    kind: 'FastAPI + React · local Ollama',
    note: 'Etsy listing writer: product photos and keywords go to a local vision model, which returns a title, description, tags, and price range as JSON.',
    links: [
      {
        label: 'Source',
        href: 'https://github.com/RameezHiro/ShelfScribe',
      },
    ],
  },
];

const Reveal = ({ children, className = '', delay = 0 }) => {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
};

const ExternalLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="font-body text-xs text-ink underline decoration-sakura decoration-2 underline-offset-4 hover:text-sakura-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sakura-text"
  >
    {children}
    <span aria-hidden="true"> ↗</span>
  </a>
);

const LinkRow = ({ links, className = '' }) => (
  <div className={`flex flex-wrap gap-x-4 gap-y-2 ${className}`}>
    {links.map((link) => (
      <ExternalLink key={link.label} href={link.href}>
        {link.label}
      </ExternalLink>
    ))}
  </div>
);

const CaseNote = ({ label, children }) => (
  <div className="border-t border-ink/15 pt-3">
    <dt className="font-tech text-[11px] uppercase tracking-[0.2em] text-sakura-text">
      {label}
    </dt>
    <dd className="mt-1.5 font-body text-sm leading-relaxed text-ink">{children}</dd>
  </div>
);

const Chapter05 = () => {
  const { scrollToChapter } = useChapterObserver();
  const nextTitle = chaptersData.getChapterById('final')?.title || 'CURRENT ARC';

  return (
    <div>
      {/* A. OPENING — one establishing spread and a table of contents */}
      <Reveal>
        <MangaSpread gap="lg">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="Scene 01" label="Evidence over adjectives" />
            <p className="mt-5 max-w-xl font-display text-2xl font-bold leading-snug text-ink md:text-3xl">
              Ideas become real when someone{' '}
              <span className="text-sakura-text">builds them</span>.
            </p>
            <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-manga-gray md:text-base">
              Pressure taught speed. Projects taught systems — where concepts stop
              being understood and start being engineered.
            </p>
          </div>
          <div className="col-span-12 md:col-span-5 md:justify-self-end md:w-full">
            <div className="border-t border-ink/15 pt-4">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-manga-gray">
                In this file
              </p>
              <ol className="mt-3 space-y-2">
                <li className="flex gap-3 border-t border-ink/10 pt-2 font-body text-sm text-ink">
                  <span className="font-tech text-xs text-sakura-text" aria-hidden="true">
                    01
                  </span>
                  Read My Book — deployed case file
                </li>
                <li className="flex gap-3 border-t border-ink/10 pt-2 font-body text-sm text-ink">
                  <span className="font-tech text-xs text-sakura-text" aria-hidden="true">
                    02
                  </span>
                  Last Light — playable case file
                </li>
                <li className="flex gap-3 border-t border-ink/10 pt-2 font-body text-sm text-ink">
                  <span className="font-tech text-xs text-sakura-text" aria-hidden="true">
                    03
                  </span>
                  Five compact records
                </li>
              </ol>
            </div>
          </div>
        </MangaSpread>
      </Reveal>


      {/* B. CASE 01 — READ MY BOOK */}
      <Reveal className="mt-10 md:mt-20">
        <div className="border-t-2 border-ink pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <SectionLabel index="Case 01" label="Deployed" />
            <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-manga-gray">
              Next.js · Vercel · live reader
            </p>
          </div>
          <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            READ MY BOOK
          </h3>
          <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-manga-gray md:text-base">
            Upload. Listen. Fall in love with books again.
          </p>
        </div>

        <MangaSpread className="mt-5 md:mt-7" gap="lg">
          <figure className="col-span-12 lg:col-span-7">
            <img
              src="/projects/read-my-book-home.png"
              alt="Read My Book live home screen: hero reading “Upload. Listen. Fall in love with books again.” beside the Sakura artwork, an upload card listing PDF, EPUB, TXT, DOCX, JPG and PNG, and a sample reader with Sakura and Arthur voice choices."
              width="1440"
              height="950"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top"
            />
            <figcaption className="mt-2 font-body text-xs leading-relaxed text-manga-gray">
              The live home screen. Your file stays on this device — only the
              sentences you listen to, and scanned pages you open, are sent to
              Sarvam, as the sidebar itself states.
            </figcaption>
          </figure>

          <div className="col-span-12 lg:col-span-5">
            <dl className="space-y-4">
              <CaseNote label="Problem">
                A book on your device is silent until you sit down and read it.
                This turns any uploaded book, paper, or report into something
                you can listen to — and then check that you remember it.
              </CaseNote>
              <CaseNote label="The build">
                A Next.js reader: upload handling, a text and scanned-page
                path, Sarvam voice in English and ten Indian languages, a
                character narrator with sentence highlighting, and a library
                with streaks, achievements, and rewards.
              </CaseNote>
              <CaseNote label="Approach">
                Files are capped at 25 MB (images at 10 MB); legacy .doc is
                not supported. The sample chapter works with no account, and
                the first sentence plays while the rest of the book stays on
                the device.
              </CaseNote>
            </dl>
            <div className="mt-5 border-t border-ink/15 pt-3">
              <p className="border-l-2 border-sakura pl-3 font-body text-xs leading-relaxed text-manga-gray">
                Only upload material you have the right to use. Listening
                sends sentences to Sarvam for audio — that is stated on the
                live page, not hidden in fine print.
              </p>
              <LinkRow links={READMYBOOK_LINKS} className="mt-3" />
            </div>
          </div>
        </MangaSpread>
      </Reveal>

      {/* C. CASE 02 — LAST LIGHT */}
      <Reveal className="mt-10 md:mt-20">
        <div className="border-t-2 border-ink pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <SectionLabel index="Case 02" label="Playable" />
            <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-manga-gray">
              Phaser · browser game · live demo
            </p>
          </div>
          <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">
            LAST LIGHT
          </h3>
          <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-manga-gray md:text-base">
            Survive the swarm — a grim forest survivors game. Walk, strike,
            and endure the swarm until the dark closes in.
          </p>
        </div>

        <MangaSpread className="mt-5 md:mt-7" gap="lg">
          <div className="col-span-12 lg:col-span-5">
            <dl className="space-y-4">
              <CaseNote label="Problem">
                In a survivors game the skill is not aim — it is movement:
                where you stand, what you kite, and which weapon you pick
                when you level up.
              </CaseNote>
              <CaseNote label="The build">
                A Phaser game that runs in the browser: move with WASD or
                drag (touch joystick on mobile), weapons fire on their own
                at the nearest enemy in range, and level-ups offer a choice
                of weapons. Time survived is the score.
              </CaseNote>
              <CaseNote label="Approach">
                A spawn budget per second rises in phases, and the enemy mix
                shifts with it — crawlers, runners, spitters, and brutes
                first, then wraiths and husks, with timed swarm events on
                top of the pressure.
              </CaseNote>
            </dl>
            <div className="mt-5 border-t border-ink/15 pt-3">
              <p className="border-l-2 border-sakura pl-3 font-body text-xs leading-relaxed text-manga-gray">
                Built to be played in the browser, not watched: the loop is
                move → level up → choose → last longer than the last run.
              </p>
              <LinkRow links={LASTLIGHT_LINKS} className="mt-3" />
            </div>
          </div>

          <figure className="col-span-12 lg:col-span-7">
            <div className="border-2 border-ink bg-deep-ink p-2">
              <img
                src="/projects/last-light-game.jpg"
                alt="Last Light starter screen: “Pick your starter” with Ashen Blade selected beside Hollow Lantern, a Begin run button, and the pixel-art knight preview."
                width="1280"
                height="800"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-2 font-body text-xs leading-relaxed text-manga-gray">
              The starter pick before a run. Enemy roster: crawler · runner ·
              spitter · brute — later wraith · husk. Spawn weights and swarm
              events escalate by the clock.
            </figcaption>
          </figure>
        </MangaSpread>
      </Reveal>

      {/* D. COMPACT INDEX — evidence-linked builds, quieter than the case files */}
      <Reveal className="mt-10 md:mt-20">
        <SectionLabel index="Scene 03" label="More builds" />
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
          The rest of the arc
        </h3>
        <div className="mt-5 border-t-2 border-ink">
          {RECORDS.map((record) => (
            <div
              key={record.name}
              className="grid grid-cols-12 gap-x-4 gap-y-2 border-b border-ink/15 py-3 md:py-4"
            >
              <span
                className="col-span-2 font-tech text-xs text-sakura-text md:col-span-1"
                aria-hidden="true"
              >
                {record.index}
              </span>
              <div className="col-span-10 md:col-span-4">
                <h4 className="font-display text-lg font-bold leading-tight tracking-tight text-ink md:text-xl">
                  {record.name}
                </h4>
                <p className="mt-1 font-tech text-[11px] uppercase tracking-[0.16em] text-manga-gray">
                  {record.kind}
                </p>
              </div>
              <p className="col-span-12 font-body text-sm leading-relaxed text-manga-gray md:col-span-5">
                {record.note}
              </p>
              <LinkRow links={record.links} className="col-span-12 md:col-span-2 md:justify-end" />
            </div>
          ))}
        </div>
        <p className="mt-3 font-body text-xs leading-relaxed text-manga-gray">
          Links open the public repository, the Task Manager Swagger UI, or a
          live build. Only artifacts that were found and checked are listed.
        </p>
      </Reveal>

      {/* E. CLOSING — growth marker beside the transition out */}
      <Reveal className="mt-12 md:mt-24">
        <div className="border-t-2 border-ink pt-8 md:pt-12">
          <MangaSpread gap="lg">
            <div className="col-span-12 md:col-span-7">
              <SectionLabel index="Scene 04" label="End of projects" />
              <p className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
                Every project left a{' '}
                <span className="text-sakura-text">system</span> behind.
              </p>
              <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-manga-gray md:text-lg">
                Building changed what learning meant.
              </p>
            </div>
            <figure className="col-span-12 w-full max-w-xs md:col-span-5 md:justify-self-end">
              <div className="relative h-52 overflow-hidden border border-ink/20 bg-paper md:h-60">
                <SakuraGrowth stage={5} crop className="h-full w-full" />
              </div>
              <figcaption className="mt-2 text-center font-tech text-[11px] uppercase tracking-[0.2em] text-manga-gray">
                Growth · Stage 05
              </figcaption>
            </figure>
          </MangaSpread>
          <div className="mt-8 flex md:mt-12 md:justify-end">
            <button
              onClick={() => scrollToChapter('final')}
              className="inline-flex items-center gap-3 font-body text-xs uppercase tracking-[0.25em] text-ink hover:text-sakura-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sakura-text"
            >
              Next — Final · {nextTitle}
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default Chapter05;
