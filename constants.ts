
import { BounceEmail, BounceType } from './types';

export const MOCK_BOUNCES: Omit<BounceEmail, 'suppressed'>[] = [
  {
    id: 'b1',
    recipient: 'user1@invalid-domain.com',
    timestamp: '2023-10-27T10:00:00Z',
    type: BounceType.Hard,
    reason: '550 5.1.1 The email account that you tried to reach does not exist.',
    status: 'Failed',
    provider: 'mx.google.com',
  },
  {
    id: 'b2',
    recipient: 'full-inbox@example.com',
    timestamp: '2023-10-27T10:05:00Z',
    type: BounceType.Soft,
    reason: '552 5.2.2 The email account that you tried to reach is over quota.',
    status: 'Delayed',
    provider: 'mail.protection.outlook.com',
  },
  {
    id: 'b3',
    recipient: 'complainer@example.com',
    timestamp: '2023-10-27T10:10:00Z',
    type: BounceType.SpamComplaint,
    reason: 'User marked message as spam.',
    status: 'Complaint',
    provider: 'feedback.yahoo.com',
  },
  {
    id: 'b4',
    recipient: 'vacation@example.com',
    timestamp: '2023-10-27T10:15:00Z',
    type: BounceType.Autoresponder,
    reason: 'Out of Office AutoReply',
    status: 'Delivered',
    provider: 'corporate-server.net',
  },
  {
    id: 'b5',
    recipient: 'another-invalid@domain.org',
    timestamp: '2023-10-27T10:20:00Z',
    type: BounceType.Hard,
    reason: '550 5.1.2 Host or domain name not found.',
    status: 'Failed',
    provider: 'mx.google.com',
  },
  {
    id: 'b6',
    recipient: 'temp-issue@provider.net',
    timestamp: '2023-10-27T10:25:00Z',
    type: BounceType.Soft,
    reason: '421 4.4.2 Connection timed out.',
    status: 'Delayed',
    provider: 'random-isp.com',
  },
  {
    id: 'b7',
    recipient: 'greylisted@server.com',
    timestamp: '2023-10-27T10:30:00Z',
    type: BounceType.Soft,
    reason: '451 4.7.1 Service unavailable, please try again later.',
    status: 'Delayed',
    provider: 'private-server.org',
  },
  {
    id: 'b8',
    recipient: 'no-mailbox-here@domain.com',
    timestamp: '2023-10-27T10:35:00Z',
    type: BounceType.Hard,
    reason: '550 No such user here.',
    status: 'Failed',
    provider: 'mail.protection.outlook.com',
  },
  {
    id: 'b9',
    recipient: 'unknown-issue@example.org',
    timestamp: '2023-10-27T10:40:00Z',
    type: BounceType.Unknown,
    reason: 'An unidentified delivery error occurred.',
    status: 'Failed',
    provider: 'unknown-provider.com',
  },
  {
    id: 'b10',
    recipient: 'blocked@corporate.com',
    timestamp: '2023-10-27T10:45:00Z',
    type: BounceType.Soft,
    reason: '554 5.7.1 Message rejected due to content policy.',
    status: 'Failed',
    provider: 'corporate-server.net',
  },
];


export const RAW_BOUNCE_SAMPLES: string[] = [
`From: MAILER-DAEMON@smtp.google.com
To: sender@yourdomain.com
Subject: Undelivered Mail Returned to Sender

This is the mail system at host smtp.google.com.
I'm sorry to have to inform you that your message could not
be delivered to one or more recipients.

<nonexistent-user@domain.com>: 550 5.1.1 The email account that you tried to reach does not exist.`,

`From: MAILER-DAEMON@smtp.protection.outlook.com
To: sender@yourdomain.com
Subject: Delivery Status Notification (Delay)

This is the mail system at host smtp.protection.outlook.com.
Your message to <full-mailbox@provider.net> was automatically delayed.
Message will be retried for 2 more day(s).

Reason: 452 4.2.2 The email account that you tried to reach is over quota.`,

`From: postmaster@feedback.yahoo.com
To: sender@yourdomain.com
Subject: Feedback Loop Report

This is a feedback loop report from Yahoo.
A user has reported a message as spam.
Source-IP: 192.0.2.1
Message-ID: <message-id@yourdomain.com>
Recipient: <spam-reporter@isp.com>
Feedback-Type: abuse`,

`From: MAILER-DAEMON@smtp.google.com
To: sender@yourdomain.com
Subject: Undelivered Mail Returned to Sender

This is the mail system at host smtp.google.com.
I'm sorry to have to inform you that your message could not
be delivered to one or more recipients.

<user@bad-dns-domain.org>: 550 5.1.2 Host or domain name not found.`,

`From: MAILER-DAEMON@corporate-server.net
To: sender@yourdomain.com
Subject: Delivery Status Notification (Failure)

This is the mail system at host corporate-server.net.
Your message to <policy-violation@corporate.com> could not be delivered.

Reason: 554 5.7.1 Message rejected due to content policy.`,

`From: MAILER-DAEMON@random-isp.com
To: sender@yourdomain.com
Subject: Delivery Status Notification (Delay)

This is the mail system at host random-isp.com.
Your message to <server-down@company.com> was automatically delayed.

Reason: 421 4.4.2 Connection timed out.`,
];