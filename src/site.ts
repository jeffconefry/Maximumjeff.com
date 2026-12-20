// Site-wide settings used by the catalog page.

// Contact and support fallback. [Replace with the real address.]
export const CONTACT_EMAIL = 'hello@maximumjeff.com';

// Tip jar: the Ko-fi page, e.g. https://ko-fi.com/maximumjeff (swap for a Stripe pay-what-you-want link any time).
// Set PUBLIC_TIP_URL as a build variable in Workers Builds. Unset, the tip jar is hidden.
export const TIP_URL = import.meta.env.PUBLIC_TIP_URL || undefined;
