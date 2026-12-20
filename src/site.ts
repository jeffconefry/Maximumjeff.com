// Site-wide settings used by the catalog page.

// Contact and support fallback. [Replace with the real address.]
export const CONTACT_EMAIL = 'hello@maximumjeff.com';

// Tip jar: a Stripe Payment Link set to "customers choose what to pay" (or Ko-fi / Buy Me a Coffee).
// Set PUBLIC_TIP_URL as a build variable in Workers Builds. Unset, the tip jar is hidden.
export const TIP_URL = import.meta.env.PUBLIC_TIP_URL || undefined;
