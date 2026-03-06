import { Service, UserPrivacyDetails } from "@shared/types";
export interface GeneratedEmail {
  subject: string;
  body: string;
}
export function generateEmail(service: Service, user: UserPrivacyDetails): GeneratedEmail {
  const date = new Date().toLocaleDateString();
  const { requestType, fullName, email, address } = user;
  let requestTitle = "";
  let legalCitations = "";
  let actionRequired = "";
  if (requestType === "DELETE") {
    requestTitle = "Request for Data Deletion (Erasure)";
    legalCitations = "pursuant to GDPR Article 17 (Right to Erasure) and/or CCPA Section 1798.105 (Request to Delete)";
    actionRequired = "permanently delete all personal data you hold regarding me across all your systems and third-party processors.";
  } else if (requestType === "ACCESS") {
    requestTitle = "Request for Data Access";
    legalCitations = "pursuant to GDPR Article 15 (Right of Access) and/or CCPA Section 1798.100/110";
    actionRequired = "provide a comprehensive report of all personal information you have collected, shared, or sold regarding me.";
  } else {
    requestTitle = "Request for Data Access and Deletion";
    legalCitations = "pursuant to GDPR Articles 15 & 17 and/or CCPA Sections 1798.100, 110, and 105";
    actionRequired = "provide a copy of all data you hold regarding me, and subsequently delete all such data from your systems.";
  }
  const subject = `Privacy Request: ${requestTitle} - ${fullName}`;
  const body = `
To the Privacy Officer at ${service.name},
Date: ${date}
Subject: ${requestTitle}
I am writing to formally submit a privacy request regarding my personal data, ${legalCitations}.
I am requesting that you ${actionRequired}
My identifying details are as follows:
- Full Name: ${fullName}
- Email Address: ${email}
${address ? `- Physical Address: ${address}` : ""}
Please confirm receipt of this request within the legally mandated timeframe. If you require additional information to verify my identity, please let me know immediately.
Furthermore, please notify me once this request has been fulfilled.
Sincerely,
${fullName}
  `.trim();
  return { subject, body };
}
export function getMailtoLink(email: string, subject: string, body: string): string {
  const safeEmail = email || "privacy-officer@company.com";
  return `mailto:${safeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}