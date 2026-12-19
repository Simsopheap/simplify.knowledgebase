import type {CSSProperties, ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

type Section = {
  step?: string;
  title: string;
  text: string;
  to: string;
};

// The three stages follow the Workflow Guide on the Simplify Home page.
const stages: Section[] = [
  {
    step: '1',
    title: translate({id: 'home.stage.monthlyTax.title', message: 'Monthly Tax'}),
    text: translate({
      id: 'home.stage.monthlyTax.text',
      message: "Enter the month's purchases, sales and salaries, and file the monthly return.",
    }),
    to: '/docs/monthly-tax',
  },
  {
    step: '2',
    title: translate({id: 'home.stage.preparePosting.title', message: 'Prepare Posting'}),
    text: translate({
      id: 'home.stage.preparePosting.text',
      message: 'Post the month into the books, clear AR/AP and VAT, check the reports and lock the month.',
    }),
    to: '/docs/prepare-posting',
  },
  {
    step: '3',
    title: translate({id: 'home.stage.toi.title', message: 'Tax on Income'}),
    text: translate({
      id: 'home.stage.toi.text',
      message: "At year end, fill the yearly Tax on Income return from the books.",
    }),
    to: '/docs/tax-on-income',
  },
];

const more: Section[] = [
  {
    title: translate({id: 'home.more.reports', message: 'Reports'}),
    text: translate({id: 'home.more.reports.text', message: 'P&L, Balance Sheet, GL, TB, AR/AP and more.'}),
    to: '/docs/reports',
  },
  {
    title: translate({id: 'home.more.contacts', message: 'Contacts and lists'}),
    text: translate({id: 'home.more.contacts.text', message: 'Vendors, customers and the chart of accounts.'}),
    to: '/docs/contacts-and-lists',
  },
  {
    title: translate({id: 'home.more.settings', message: 'Settings'}),
    text: translate({id: 'home.more.settings.text', message: 'Branches, users, closing dates and the audit trail.'}),
    to: '/docs/settings',
  },
  {
    title: translate({id: 'home.more.integrations', message: 'Integrations'}),
    text: translate({id: 'home.more.integrations.text', message: 'Sync with LocalizeBook.'}),
    to: '/docs/integrations',
  },
  {
    title: translate({id: 'home.more.faq', message: 'FAQ'}),
    text: translate({id: 'home.more.faq.text', message: 'Common questions and error messages.'}),
    to: '/docs/faq',
  },
  {
    title: translate({id: 'home.more.glossary', message: 'Glossary'}),
    text: translate({id: 'home.more.glossary.text', message: 'Tax and accounting words in English and Khmer.'}),
    to: '/docs/glossary',
  },
];

// Motion: only opacity/transform, short, ease-out; all off with prefers-reduced-motion (see custom.css).
const cardClass =
  'group relative block rounded-xl bg-surface px-[1.4rem] py-5 text-inherit transition duration-200 ease-out-soft ' +
  'hover:-translate-y-[3px] hover:bg-brand-highlight hover:text-inherit hover:no-underline ' +
  'hover:shadow-[0_10px_24px_-14px_rgba(60,90,10,0.45)] active:-translate-y-px ' +
  'focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-brand-deep';

function Card({
  step,
  title,
  text,
  to,
  index,
  reveal,
}: Section & {index: number; reveal?: boolean}): ReactNode {
  return (
    <Link
      to={to}
      className={`${cardClass} ${reveal ? 'reveal-on-scroll' : 'animate-fade-up-sm stagger'}`}
      style={{'--i': index} as CSSProperties}>
      <span
        aria-hidden="true"
        className="absolute top-5 right-5 font-bold text-brand-deep transition duration-200 ease-out-soft max-lg:opacity-100 lg:-translate-x-1.5 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-x-0 lg:group-focus-visible:opacity-100">
        →
      </span>
      {step && (
        <span className="mb-2.5 inline-flex size-[1.9rem] items-center justify-center rounded-full bg-brand font-bold text-white transition-transform duration-200 ease-out-soft group-hover:scale-110">
          {step}
        </span>
      )}
      <Heading as="h3" className="mb-1.5 pr-6">
        {title}
      </Heading>
      <p className="m-0 text-muted">{text}</p>
    </Link>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({id: 'home.pageTitle', message: 'Help'})}
      description={translate({
        id: 'home.description',
        message: 'Learn Simplify step by step: set up, monthly tax, posting and Tax on Income.',
      })}>
      <header className="relative overflow-hidden bg-gradient-to-b from-brand-light to-transparent pt-16 pb-12 text-center">
        {/* A soft brand-green glow that drifts slowly behind the heading. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[10%] -top-[40%] h-[120%] animate-glow-drift bg-[radial-gradient(closest-side,var(--color-brand-highlight),transparent_70%)] opacity-55"
        />
        <div className="container relative">
          <Heading as="h1" className="mb-3 animate-fade-up text-[2rem] lg:text-[2.6rem]">
            <Translate id="home.hero.title">How can we help?</Translate>
          </Heading>
          <p className="mx-auto mb-7 max-w-[40rem] animate-fade-up text-lg text-muted [animation-delay:80ms]">
            <Translate id="home.hero.text">
              Learn Simplify step by step, from the first setup to the yearly Tax on Income return.
            </Translate>
          </p>
          <div className="inline-block animate-fade-up [animation-delay:160ms]">
            <Link
              className="button button--primary button--lg transition duration-150 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_var(--ifm-color-primary)] active:translate-y-0 active:scale-[0.98]"
              to="/docs/getting-started">
              <Translate id="home.hero.start">Getting started</Translate>
            </Link>
          </div>
        </div>
      </header>
      <main className="container">
        <section className="my-10">
          <Heading as="h2">
            <Translate id="home.stages.title">The three stages of your work</Translate>
          </Heading>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {stages.map((s, i) => (
              <Card key={s.to} index={i} {...s} />
            ))}
          </div>
        </section>
        <section className="my-10">
          <Heading as="h2">
            <Translate id="home.more.title">More help</Translate>
          </Heading>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {more.map((s, i) => (
              <Card key={s.to} index={i} reveal {...s} />
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
