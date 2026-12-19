import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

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

function Card({step, title, text, to}: Section): ReactNode {
  return (
    <Link to={to} className={styles.card}>
      {step && <span className={styles.step}>{step}</span>}
      <Heading as="h3" className={styles.cardTitle}>
        {title}
      </Heading>
      <p className={styles.cardText}>{text}</p>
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
      <header className={styles.hero}>
        <div className="container">
          <Heading as="h1" className={styles.heroTitle}>
            <Translate id="home.hero.title">How can we help?</Translate>
          </Heading>
          <p className={styles.heroText}>
            <Translate id="home.hero.text">
              Learn Simplify step by step, from the first setup to the yearly Tax on Income return.
            </Translate>
          </p>
          <Link className="button button--primary button--lg" to="/docs/getting-started">
            <Translate id="home.hero.start">Getting started</Translate>
          </Link>
        </div>
      </header>
      <main className="container">
        <section className={styles.section}>
          <Heading as="h2">
            <Translate id="home.stages.title">The three stages of your work</Translate>
          </Heading>
          <div className={styles.grid3}>
            {stages.map((s) => (
              <Card key={s.to} {...s} />
            ))}
          </div>
        </section>
        <section className={styles.section}>
          <Heading as="h2">
            <Translate id="home.more.title">More help</Translate>
          </Heading>
          <div className={styles.grid3}>
            {more.map((s) => (
              <Card key={s.to} {...s} />
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
