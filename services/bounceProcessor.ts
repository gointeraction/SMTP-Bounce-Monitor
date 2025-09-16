import { BounceEmail, BounceType } from '../types';

// More robust regex patterns

// Extracts the domain from the From: header, targeting common bounce senders.
const providerRegex = /from:\s*(?:mailer-daemon|postmaster)@([^\s>]+)/i;

// Tries to find the recipient from a standard DSN field, then a common <email> pattern, then a FBL report pattern.
// This decouples recipient identification from reason classification.
const recipientRegex = /final-recipient:\s*rfc822;\s*([^\s<>]+)|<([^\s<>]+@[^\s<>]+)>|recipient:\s*<([^\s<>]+@[^\s<>]+)>/i;

// Catches common hard bounce reasons (5xx codes) with specific keywords. It captures the entire line for context.
const hardBounceRegex = /(5\d{2}\s+.*(?:user unknown|no such user|no mailbox|account disabled|does not exist|not found|bad destination|unrouteable address|recipient rejected|address rejected))/i;

// Catches common soft bounce reasons. It prioritizes 4xx codes but also includes specific temporary 5xx issues like mailbox full/over quota.
// The user requested this to be more robust to capture more variations.
const softBounceRegex = /((?:4\d{2}|552|554)\s+.*(?:over quota|mailbox full|connection timed out|service unavailable|greylisting|transient|temporary|try again later|content policy|server too busy))/i;

// Catches spam complaints from Feedback Loop (FBL) reports by looking for the specific header, a more reliable method.
const spamComplaintRegex = /feedback-type:\s*abuse/i;

/**
 * Parses a raw bounce email message and categorizes it.
 * This version uses more robust regex to first identify the recipient and then classify the bounce reason,
 * making it more resilient to variations in bounce message formats.
 * @param rawEmail The raw text content of the bounce email.
 * @returns A structured BounceEmail object.
 */
export const processRawBounce = (rawEmail: string): BounceEmail => {
    const recipientMatch = rawEmail.match(recipientRegex);
    const providerMatch = rawEmail.match(providerRegex);

    // The recipient can be in capture group 1, 2, or 3, depending on which pattern matched.
    const recipient = recipientMatch ? (recipientMatch[1] || recipientMatch[2] || recipientMatch[3]) : 'unknown@example.com';
    const provider = providerMatch ? providerMatch[1] : 'unknown';


    // Check for Spam Complaint first as it's a specific report type
    if (spamComplaintRegex.test(rawEmail)) {
        return {
            id: `b${Date.now()}`,
            recipient: recipient,
            timestamp: new Date().toISOString(),
            type: BounceType.SpamComplaint,
            reason: 'User reported message as spam via Feedback Loop.',
            status: 'Complaint',
            suppressed: true,
            provider: provider,
        };
    }
    
    // Check for Hard Bounce
    const hardMatch = rawEmail.match(hardBounceRegex);
    if (hardMatch) {
        return {
            id: `b${Date.now()}`,
            recipient: recipient,
            timestamp: new Date().toISOString(),
            type: BounceType.Hard,
            reason: hardMatch[0].trim(), // Capture the full matched reason line for better context
            status: 'Failed',
            suppressed: true,
            provider: provider,
        };
    }

    // Check for Soft Bounce
    const softMatch = rawEmail.match(softBounceRegex);
    if (softMatch) {
        return {
            id: `b${Date.now()}`,
            recipient: recipient,
            timestamp: new Date().toISOString(),
            type: BounceType.Soft,
            reason: softMatch[0].trim(), // Capture the full matched reason line for better context
            status: 'Delayed',
            suppressed: false,
            provider: provider,
        };
    }

    // Default to Unknown if no specific match, but we still attempt to provide the recipient
    return {
        id: `b${Date.now()}`,
        recipient: recipient,
        timestamp: new Date().toISOString(),
        type: BounceType.Unknown,
        reason: 'Could not automatically determine bounce reason from message.',
        status: 'Failed',
        suppressed: false,
        provider: provider,
    };
};