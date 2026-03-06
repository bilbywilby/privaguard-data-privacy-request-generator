import { Service, UserPrivacyDetails, TrackedRequest } from "@shared/types";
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
export type FollowUpType = 'STANDARD' | 'ESCALATE' | 'FINAL';
export function generateFollowUpEmail(serviceName: string, user: UserPrivacyDetails, type: FollowUpType): GeneratedEmail {
  const { fullName, requestType } = user;
  const deadline = requestType === 'DELETE' ? '30 days' : '45 days';
  let subject = "";
  let bodyPrefix = "";
  let consequences = "";
  if (type === 'STANDARD') {
    subject = `FOLLOW-UP: Pending Privacy Request - ${serviceName}`;
    bodyPrefix = `I am writing to follow up on my privacy request submitted over 14 days ago. I have not yet received confirmation of receipt or processing.`;
    consequences = `Please be reminded that under relevant privacy regulations (GDPR/CCPA), you are required to acknowledge and process this request within ${deadline}.`;
  } else if (type === 'ESCALATE') {
    subject = `URGENT: Overdue Privacy Request Compliance - ${serviceName}`;
    bodyPrefix = `My privacy request is now over 30 days old and remains unfulfilled. This delay constitutes a potential violation of statutory response timelines.`;
    consequences = `If this matter is not resolved immediately, I will be forced to file a formal complaint with the relevant Data Protection Authority (DPO) and/or the Federal Trade Commission (FTC).`;
  } else {
    subject = `FINAL NOTICE: Intent to Report Privacy Violation - ${serviceName}`;
    bodyPrefix = `Despite multiple follow-ups, your organization has failed to comply with my legal request for data erasure/access.`;
    consequences = `This is my final notice. If I do not receive a comprehensive response within 7 business days, I will initiate formal regulatory action without further communication.`;
  }
  const body = `
To the Privacy Team at ${serviceName},
${bodyPrefix}
${consequences}
I look forward to your immediate confirmation that my data has been handled according to my original request.
Sincerely,
${fullName}
  `.trim();
  return { subject, body };
}
export function getMailtoLink(email: string, subject: string, body: string): string {
  const safeEmail = email || "privacy@company.com";
  return `mailto:${safeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}