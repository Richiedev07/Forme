import { company } from "./site-config";

export interface LegalSection {
  heading: string;
  body: string[];
}

/** DRAFTS. Not reviewed by a lawyer. Everything marked [To be confirmed] must be settled before launch. */
export const privacySections: LegalSection[] = [
  {
    heading: "Who we are",
    body: [
      `FORME is an international business technology company founded by Olanrewaju Israel Richman. You can reach us at ${company.email}.`,
      "[To be confirmed: registered legal entity name, registration number and address.]",
    ],
  },
  {
    heading: "What this policy covers",
    body: [
      "This policy describes how we handle personal information collected through the FORME website and, once launched, the FORME platform, including AutomateHQ, MarketLoop and RouteX.",
    ],
  },
  {
    heading: "Information we collect",
    body: [
      "Information you give us: your name, email address, company and message when you contact us. When accounts open, we will also collect account details, business details and the records you store in your workspace.",
      "Technical information: our hosting provider may record technical details such as IP address, browser type and the pages requested in server logs.",
    ],
  },
  {
    heading: "How we use information",
    body: [
      "To respond to your enquiries, to operate, secure and improve the website and platform, to provide the products you subscribe to, and to meet legal obligations.",
      "[To be confirmed: the legal basis for each use in each region, for example under the GDPR in the European Economic Area and the Nigeria Data Protection Act 2023.]",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "We do not sell personal information. We share it only with service providers that help us run FORME, such as hosting, email delivery and, once enabled, payment processing (for example Stripe or Paystack), or where the law requires.",
      "[To be confirmed: the final list of service providers.]",
    ],
  },
  {
    heading: "International transfers",
    body: [
      "FORME serves customers worldwide, so information may be processed in countries other than yours.",
      "[To be confirmed: the safeguards used, once hosting and providers are chosen.]",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep information only as long as needed for the purposes above, or as the law requires.",
      "[To be confirmed: specific retention periods.]",
    ],
  },
  {
    heading: "Your rights",
    body: [
      `Depending on where you live, you may have the right to access, correct, delete or export your personal information, or to object to certain uses. To make a request, email ${company.email}.`,
    ],
  },
  {
    heading: "Security",
    body: [
      "We take reasonable technical and organizational measures to protect information. No online service can be guaranteed to be completely secure.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "This website currently sets no analytics or advertising cookies. If that changes, this section will be updated first.",
    ],
  },
  {
    heading: "Children",
    body: [
      "FORME is a service for businesses and is not directed at children.",
      "[To be confirmed: minimum age.]",
    ],
  },
  {
    heading: "Changes to this policy",
    body: ["We will post changes on this page and update the effective date.", "[To be confirmed: effective date.]"],
  },
  {
    heading: "Contact",
    body: [`Questions about this policy: ${company.email}.`],
  },
];

export const termsSections: LegalSection[] = [
  {
    heading: "Agreement",
    body: [
      "By using the FORME website or platform you agree to these terms. If you use FORME for a business, you confirm that you have the authority to bind that business.",
    ],
  },
  {
    heading: "The service",
    body: [
      "FORME provides business automation (AutomateHQ), commerce management (MarketLoop) and logistics management (RouteX). The platform is in development, so features, availability and plans may change before and after launch.",
    ],
  },
  {
    heading: "Accounts and workspaces",
    body: [
      "You are responsible for the accuracy of your account details, for keeping your credentials secure and for the activity of the people you invite to your workspace. Workspace owners control member roles and permissions.",
    ],
  },
  {
    heading: "Acceptable use",
    body: [
      "You may not misuse FORME, including by trying to access another business's data, interfering with the service, or using it for unlawful activity.",
    ],
  },
  {
    heading: "Subscriptions and payments",
    body: [
      "Paid plans will be billed monthly or annually. Payments will be processed by third-party providers such as Stripe or Paystack.",
      "[To be confirmed: prices, billing terms, taxes, refunds and cancellation terms.]",
    ],
  },
  {
    heading: "Your data",
    body: [
      "You own the data you put into FORME. You give us the permission needed to host and process it in order to provide the service.",
      "[To be confirmed: data export and deletion terms when a subscription ends.]",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "FORME, its logo and its software belong to FORME and its licensors. These terms do not transfer any ownership to you.",
    ],
  },
  {
    heading: "Availability",
    body: [
      "We aim to keep FORME available but do not guarantee uninterrupted service.",
      "[To be confirmed: any service levels offered on paid plans.]",
    ],
  },
  {
    heading: "Disclaimers and liability",
    body: [
      "To the extent the law allows, the service is provided as is.",
      "[To be confirmed with a lawyer: limitation of liability and indemnities.]",
    ],
  },
  {
    heading: "Ending use",
    body: [
      "You may stop using FORME at any time. We may suspend or end access for a breach of these terms or to protect the service and other customers.",
    ],
  },
  {
    heading: "Governing law",
    body: ["[To be confirmed: governing law and the courts that will handle disputes.]"],
  },
  {
    heading: "Contact",
    body: [`Questions about these terms: ${company.email}.`],
  },
];
