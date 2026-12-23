/** Addresses outside the help site, in one place. They open in a new tab, so the guide stays open. */
const SUBSCRIPTIONS = 'https://subscription.localizebook.com/simplify/subscriptions';

export const LINKS = {
  /** The same sign-in page as the Login button on localizebook.com; then the customer's Simplify subscriptions */
  login: `https://me.localizebook.com?returnUrl=${SUBSCRIPTIONS}`,
  signUp: `https://me.localizebook.com/register?returnUrl=${SUBSCRIPTIONS}`,
  pricing: 'https://localizebook.com/simplify-accounting',
  telegram: 'https://t.me/localizechat_bot',
} as const;
