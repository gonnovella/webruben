// src/lib/mail.ts
export const buildMailto = (to: string, subject?: string, body?: string) =>
  `mailto:${to}${
    subject || body ? "?" : ""
  }${subject ? `subject=${encodeURIComponent(subject)}` : ""}${
    subject && body ? "&" : ""
  }${body ? `body=${encodeURIComponent(body)}` : ""}`;

export const buildGmail = (to: string, subject?: string, body?: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${
    subject ? `&su=${encodeURIComponent(subject)}` : ""
  }${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const buildOutlookWeb = (to: string, subject?: string, body?: string) =>
  `https://outlook.live.com/owa/?path=/mail/action/compose&to=${encodeURIComponent(to)}${
    subject ? `&subject=${encodeURIComponent(subject)}` : ""
  }${body ? `&body=${encodeURIComponent(body)}` : ""}`;

export const buildOutlook365 = (to: string, subject?: string, body?: string) =>
  `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(to)}${
    subject ? `&subject=${encodeURIComponent(subject)}` : ""
  }${body ? `&body=${encodeURIComponent(body)}` : ""}`;
