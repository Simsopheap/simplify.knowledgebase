/** Addresses outside the help site, in one place. They open in a new tab, so the guide stays open. */
const SUBSCRIPTIONS = 'https://subscription.localizebook.com/simplify/subscriptions';

export const LINKS = {
  /** The same sign-in page as the Login button on localizebook.com; then the customer's Simplify subscriptions */
  login: `https://me.localizebook.com?returnUrl=${SUBSCRIPTIONS}`,
  signUp: `https://me.localizebook.com/register?returnUrl=${SUBSCRIPTIONS}`,
  pricing: 'https://localizebook.com/simplify-accounting',
  telegram: 'https://t.me/localizechat_bot',
} as const;

/**
 * Visitor statistics (stats.service.ts). code: the site code of the GoatCounter account, the MYCODE in
 * MYCODE.goatcounter.com (not a secret); empty = nothing is counted. host: where the published site is; change it with a
 * custom domain. The script is a fixed version: the browser refuses it if the file is ever changed (integrity).
 */
export const STATS = {
  code: 'testerkhmer',
  host: 'simsopheap.github.io',
  script: 'https://gc.zgo.at/count.v5.js',
  integrity: 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ',
} as const satisfies Record<string, string>;
