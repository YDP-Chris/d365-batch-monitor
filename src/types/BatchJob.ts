export interface BatchJob {
  id: string;
  name: string;
  description: string;
  lastRunTime: Date;
  status: 'healthy' | 'warning' | 'failed' | 'unknown';
  expectedFrequency: number; // hours
  nextScheduledRun?: Date;
  executionDuration?: number; // minutes
  errorMessage?: string;
}

export interface D365Settings {
  environmentUrl: string;
  username: string;
  authToken: string;
  lastConnected?: Date;
  isConnected: boolean;
}

export interface D365BatchJobResponse {
  RecId: number;
  BatchJobId: string;
  Caption: string;
  Status: number;
  StartDateTime: string;
  EndDateTime: string;
  CreatedDateTime: string;
}