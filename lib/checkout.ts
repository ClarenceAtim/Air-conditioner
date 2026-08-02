/**
 * Shared checkout types and validation.
 *
 * The same `validateCheckout` runs on the client (instant feedback) and on the
 * server (source of truth), so a customer with JavaScript disabled or a bot
 * hitting the API directly is validated identically.
 */

export interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  company: string; // optional
  country: string;
  city: string;
  address: string;
  postalCode: string;
  notes: string; // optional
}

export interface CheckoutPayload extends CustomerDetails {
  items: CheckoutItem[];
  /** Honeypot — must stay empty. Bots that autofill every field trip it. */
  website?: string;
  /** Client render timestamp (ms). Submissions faster than humans are bots. */
  formStartedAt?: number;
}

export type CheckoutErrors = Partial<Record<keyof CustomerDetails, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits, spaces, and + ( ) - . — at least 7 digits overall.
const PHONE_RE = /^[+()\d][\d\s().-]{6,}$/;

export const REQUIRED_FIELDS: (keyof CustomerDetails)[] = [
  "fullName",
  "email",
  "phone",
  "country",
  "city",
  "address",
  "postalCode",
];

/** Validate the customer-facing fields. Returns a map of field -> message. */
export function validateCheckout(values: CustomerDetails): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "That name looks too short.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (!PHONE_RE.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.country.trim()) errors.country = "Please select your country.";
  if (!values.city.trim()) errors.city = "Please enter your city.";

  if (!values.address.trim()) {
    errors.address = "Please enter your shipping address.";
  } else if (values.address.trim().length < 5) {
    errors.address = "Please enter a fuller address.";
  }

  if (!values.postalCode.trim()) {
    errors.postalCode = "Please enter your postal code.";
  }

  return errors;
}

/** Trim and normalise the customer fields before persisting or emailing. */
export function normaliseCustomer(values: CustomerDetails): CustomerDetails {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    company: values.company.trim(),
    country: values.country.trim(),
    city: values.city.trim(),
    address: values.address.trim(),
    postalCode: values.postalCode.trim(),
    notes: values.notes.trim(),
  };
}

/** Countries the store ships to, shown in the checkout Country <select>. */
export const SHIPPING_COUNTRIES = [
  "Austria",
  "Belgium",
  "Bulgaria",
  "Croatia",
  "Cyprus",
  "Czechia",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Ireland",
  "Italy",
  "Latvia",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Netherlands",
  "Norway",
  "Poland",
  "Portugal",
  "Romania",
  "Slovakia",
  "Slovenia",
  "Spain",
  "Sweden",
  "Switzerland",
  "United Kingdom",
] as const;
