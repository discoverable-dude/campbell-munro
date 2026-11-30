export type Portal = {
  name: string;
  text: string;
  /** [To confirm] Campbell Munro / Discoverable to supply the official login and app URLs. Buttons stay inactive until set. */
  loginUrl?: string;
  appUrl?: string;
  /** [To confirm] Custom 'forgotten password' link, once Plannr's specification arrives. */
  forgotUrl?: string;
};

/** Plannr is the main portal and is shown large. The platforms below it are used less, so they are smaller. */
export const mainPortal: Portal = { name: "Plannr", text: "Your financial plan, documents and secure messages." };

export const otherPortals: Portal[] = [
  { name: "Transact", text: "Your investment platform account." },
  { name: "M&G", text: "Your M&G investments and pensions." },
  { name: "AJ Bell", text: "Your AJ Bell investment account." },
];
