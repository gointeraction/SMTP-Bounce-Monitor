
import { BounceEmail, BounceType } from '../types';

// Regex to find recipient and reason for different bounce types
const hardBounceRegex = /<(.+?)>:\s+(5\d{2}\s+.*(?:does not exist|no such user|host or domain name not found|bad-dns-domain))/i;
const softBounceRegex = /<(.+?)>:\s+((?:4\d{2}|552|554)\s+.*(?:over quota|connection timed out|service unavailable|content policy|server-down|full-mailbox))/i;
const spamComplaintRegex = /Recipient:\s*<(.+?)>/i;

/**
 * Parses a raw bounce email message and categorizes it.
 * @param rawEmail The raw text content of the bounce email.
 * @returns A structured BounceEmail object.
 */
export const processRawBounce = (rawEmail: string): BounceEmail => {
    let match;

    // Check for Hard Bounce
    match = rawEmail.match(hardBounceRegex);
    if (match) {
        return {
            id: `b${Date.now()}`,
            recipient: match[1],
            timestamp: new Date().toISOString(),
            type: BounceType.Hard,
            reason: match[2].trim(),
            status: 'Failed',
            suppressed: true,
        };
    }

    // Check for Soft Bounce
    match = rawEmail.match(softBounceRegex);
    if (match) {
        return {
            id: `b${Date.now()}`,
            recipient: match[1],
            timestamp: new Date().toISOString(),
            type: BounceType.Soft,
            reason: match[2].trim(),
            status: 'Delayed',
            suppressed: false,
        };
    }

    // Check for Spam Complaint
    match = rawEmail.match(spamComplaintRegex);
    if (match) {
        return {
            id: `b${Date.now()}`,
            recipient: match[1],
            timestamp: new Date().toISOString(),
            type: BounceType.SpamComplaint,
            reason: 'User reported message as spam via Feedback Loop.',
            status: 'Complaint',
            suppressed: true,
        };
    }

    // Default to Unknown if no match
    return {
        id: `b${Date.now()}`,
        recipient: 'unknown@example.com',
        timestamp: new Date().toISOString(),
        type: BounceType.Unknown,
        reason: 'Could not automatically determine bounce reason from message.',
        status: 'Failed',
        suppressed: false,
    };
};
