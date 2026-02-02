import { BatchJob, D365Settings, D365BatchJobResponse } from '../types/BatchJob';

// Predefined critical batch jobs that organizations typically monitor
const CRITICAL_BATCH_JOBS = [
  { id: 'LedgerJournalPeriodicJob', name: 'Ledger Journal Posting', frequency: 24 },
  { id: 'InventCloseJob', name: 'Inventory Closing', frequency: 24 },
  { id: 'CustInvoiceJob', name: 'Customer Invoicing', frequency: 4 },
  { id: 'VendInvoiceJob', name: 'Vendor Invoice Processing', frequency: 8 },
  { id: 'PayrollCalculation', name: 'Payroll Calculation', frequency: 168 }, // Weekly
  { id: 'FinancialReporting', name: 'Financial Reporting', frequency: 24 },
  { id: 'DataExportJob', name: 'Data Export to DW', frequency: 12 },
  { id: 'MasterPlanningJob', name: 'Master Planning Run', frequency: 24 },
  { id: 'ConsolidationJob', name: 'Financial Consolidation', frequency: 24 },
  { id: 'BankReconciliation', name: 'Bank Reconciliation', frequency: 24 }
];

class D365ApiService {
  private settings: D365Settings | null = null;

  setSettings(settings: D365Settings): void {
    this.settings = settings;
  }

  async testConnection(settings: D365Settings): Promise<boolean> {
    try {
      const response = await fetch(`${settings.environmentUrl.replace(/\/$/, '')}/data/$metadata`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${settings.authToken}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      return response.ok;
    } catch (error) {
      console.error('Connection test failed:', error);
      return false;
    }
  }

  async fetchBatchJobs(): Promise<BatchJob[]> {
    if (!this.settings) {
      throw new Error('D365 settings not configured');
    }

    try {
      // In a real implementation, this would call the actual D365 OData API
      // For now, we'll simulate the API call with realistic data structure
      const response = await this.simulateD365ApiCall();
      return this.transformBatchJobData(response);
    } catch (error) {
      console.error('Failed to fetch batch jobs:', error);
      throw new Error('Failed to retrieve batch job data from D365');
    }
  }

  // Simulate D365 API response for demo purposes
  // In production, this would be replaced with actual OData API calls
  private async simulateD365ApiCall(): Promise<D365BatchJobResponse[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Generate realistic batch job data
    const now = new Date();
    return CRITICAL_BATCH_JOBS.map((job, index) => {
      const lastRun = new Date(now.getTime() - (Math.random() * job.frequency * 60 * 60 * 1000));
      const endTime = new Date(lastRun.getTime() + (Math.random() * 30 * 60 * 1000));

      return {
        RecId: 1000 + index,
        BatchJobId: job.id,
        Caption: job.name,
        Status: Math.random() > 0.8 ? 2 : (Math.random() > 0.9 ? 1 : 3), // Mostly successful
        StartDateTime: lastRun.toISOString(),
        EndDateTime: endTime.toISOString(),
        CreatedDateTime: lastRun.toISOString()
      };
    });
  }

  private transformBatchJobData(apiData: D365BatchJobResponse[]): BatchJob[] {
    return apiData.map(job => {
      const lastRunTime = new Date(job.StartDateTime);
      const expectedFrequency = CRITICAL_BATCH_JOBS.find(cj => cj.id === job.BatchJobId)?.frequency || 24;
      const status = this.calculateJobStatus(lastRunTime, expectedFrequency, job.Status);

      return {
        id: job.BatchJobId,
        name: job.Caption,
        description: this.getJobDescription(job.BatchJobId),
        lastRunTime,
        status,
        expectedFrequency,
        executionDuration: job.EndDateTime ?
          Math.round((new Date(job.EndDateTime).getTime() - new Date(job.StartDateTime).getTime()) / (1000 * 60)) : undefined,
        errorMessage: job.Status === 1 ? 'Job execution failed' : undefined
      };
    });
  }

  private calculateJobStatus(lastRun: Date, expectedFrequency: number, apiStatus: number): BatchJob['status'] {
    // API Status: 1 = Error, 2 = Finished, 3 = Executing, 4 = Ready, 5 = Waiting
    if (apiStatus === 1) return 'failed';

    const hoursAgo = (Date.now() - lastRun.getTime()) / (1000 * 60 * 60);

    if (hoursAgo > expectedFrequency * 2) return 'failed';
    if (hoursAgo > expectedFrequency * 1.5) return 'warning';
    return 'healthy';
  }

  private getJobDescription(jobId: string): string {
    const descriptions: Record<string, string> = {
      'LedgerJournalPeriodicJob': 'Posts pending ledger journal entries to the general ledger',
      'InventCloseJob': 'Closes inventory periods and calculates cost adjustments',
      'CustInvoiceJob': 'Processes customer invoices and updates accounts receivable',
      'VendInvoiceJob': 'Processes vendor invoices and updates accounts payable',
      'PayrollCalculation': 'Calculates employee payroll including deductions and taxes',
      'FinancialReporting': 'Generates financial statements and management reports',
      'DataExportJob': 'Exports transactional data to data warehouse for analytics',
      'MasterPlanningJob': 'Runs master planning to optimize inventory and production',
      'ConsolidationJob': 'Consolidates financial data across multiple legal entities',
      'BankReconciliation': 'Reconciles bank statements with cash accounts'
    };
    return descriptions[jobId] || 'Critical business process batch job';
  }
}

export const d365Api = new D365ApiService();