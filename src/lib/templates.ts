import { Service, UserPrivacyDetails } from "@shared/types";
export interface GeneratedEmail {
  subject: string;
  body: string;
}
export function generateEmail(service: Service, user: UserPrivacyDetails): GeneratedEmail {
  const date = new Date().toLocaleDateString();
  const { requestType, fullName, email, address, reason } = user;
  let requestTitle = "";
  let legalCitations = "";
  let actionRequired = "";
  if (requestType === "DELETE") {
    requestTitle = "Request for Data Deletion (Right to Erasure)";
    legalCitations = "pursuant to GDPR Article 17, CCPA Section 1798.105, and other applicable privacy regulations";
    actionRequired = "permanently delete all personal data you hold regarding me across all your systems, backups, and third-party processors.";
  } else if (requestType === "ACCESS") {
    requestTitle = "Request for Data Access / Portability";
    legalCitations = "pursuant to GDPR Article 15 and CCPA Section 1798.100/110";
    actionRequired = "provide a comprehensive, machine-readable report of all personal information you have collected, shared, or sold regarding my identity.";
  } else {
    requestTitle = "Request for Data Access and Deletion";
    legalCitations = "pursuant to GDPR Articles 15 & 17 and CCPA Sections 1798.100-115";
    actionRequired = "provide a copy of all data you hold regarding me, and subsequently confirm the permanent deletion of all such data from your systems.";
  }
  const subject = `Privacy Request: ${requestTitle} - ${fullName}`;
  const reasonText = reason ? `The reason for this request is: ${reason}.` : "I am submitting this request to exercise my legal rights to privacy and data control.";
  const body = `
To the Data Protection Officer / Privacy Team at ${service.name},
Date: ${date}
Subject: Formal ${requestTitle}
I am writing to formally submit a privacy request regarding my personal data, ${legalCitations}.
I am requesting that you ${actionRequired}
${reasonText}
My identifying details for verification are as follows:
- Full Name: ${fullName}
- Primary Email Address: ${email}
${address ? `- Associated Physical Address: ${address}` : ""}
Please confirm receipt of this request within the legally mandated timeframe (30 days for GDPR / 45 days for CCPA). If you require additional specific information to verify my identity, please contact me at this email address immediately with a description of the required documentation.
Furthermore, please notify me in writing once this request has been successfully fulfilled.
Sincerely,
${fullName}
  `.trim();
  return { subject, body };
}
export function getMailtoLink(email: string, subject: string, body: string): string {
  const safeEmail = email || "privacy@company.com";
  return `mailto:${safeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}