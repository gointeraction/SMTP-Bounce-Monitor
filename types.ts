export enum BounceType {
  Hard = 'Hard',
  Soft = 'Soft',
  SpamComplaint = 'Spam Complaint',
  Autoresponder = 'Autoresponder',
  Unknown = 'Unknown',
}

export interface BounceEmail {
  id: string;
  recipient: string;
  timestamp: string;
  type: BounceType;
  reason: string;
  status: string;
  suppressed: boolean;
  provider: string;
}

export enum View {
  DASHBOARD = 'DASHBOARD',
  CONFIGURATION = 'CONFIGURATION',
  SUPPRESSION_LIST = 'SUPPRESSION_LIST',
  PROCESSING = 'PROCESSING',
  DOCUMENTATION = 'DOCUMENTATION',
}