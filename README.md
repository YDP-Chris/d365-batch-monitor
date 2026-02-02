# D365 Batch Job Heartbeat Monitor

A real-time monitoring dashboard for critical Microsoft Dynamics 365 Finance & Operations batch jobs. Provides color-coded status indicators to quickly identify failed or delayed jobs before they impact business operations.

## Features

- **Real-time Monitoring**: Connect to your D365 environment via OData API
- **Visual Status Indicators**: Color-coded status (Green/Yellow/Red) for immediate problem identification
- **Critical Job Focus**: Monitors 10 predefined critical batch jobs common to most D365 implementations
- **Mobile Responsive**: Check job status on-the-go from any device
- **Secure Storage**: Credentials stored locally in browser only
- **Quick Setup**: Connect in under 5 minutes with clear setup instructions

## Setup Instructions

### 1. Obtain D365 API Access

You'll need access to your D365 Finance & Operations environment's OData API:

**Option A: Service Account (Recommended)**
1. In D365, go to **System Administration > Setup > Azure Active Directory applications**
2. Create a new application registration or use existing service account
3. Note the **Client ID** and generate a **Client Secret**
4. Assign appropriate security roles (typically **System user** with batch job read permissions)

**Option B: Personal Access Token**
1. Use your D365 username/password with OAuth flow
2. Generate a bearer token using your organization's authentication method

### 2. Configure the Application

1. Open the D365 Batch Monitor application
2. Click **"Connect to D365"** or the **Settings** button
3. Fill in the required information:
   - **Environment URL**: Your D365 F&O environment URL (e.g., `https://yourenvironment.operations.dynamics.com`)
   - **Username**: Your D365 username (optional for service accounts)
   - **Access Token**: Your bearer token or service account credentials

### 3. Test Connection

1. Click **"Test Connection"** to verify your credentials
2. Wait for the success confirmation (✓ Connected)
3. Click **"Save Settings"** to store your configuration locally

### 4. Monitor Your Jobs

Once connected, the dashboard will display:
- Color-coded status for each critical batch job
- Last run times and execution duration
- Job descriptions and expected frequencies
- Overall health summary

## Monitored Batch Jobs

The application monitors these critical D365 batch jobs by default:

| Job Name | Description | Frequency |
|----------|-------------|-----------|
| Ledger Journal Posting | Posts pending journal entries to GL | Daily |
| Inventory Closing | Closes inventory periods | Daily |
| Customer Invoicing | Processes customer invoices | Every 4 hours |
| Vendor Invoice Processing | Processes vendor invoices | Every 8 hours |
| Payroll Calculation | Calculates employee payroll | Weekly |
| Financial Reporting | Generates financial statements | Daily |
| Data Export to DW | Exports data to warehouse | Every 12 hours |
| Master Planning Run | Optimizes inventory/production | Daily |
| Financial Consolidation | Consolidates multi-entity data | Daily |
| Bank Reconciliation | Reconciles bank statements | Daily |

## Status Indicators

- 🟢 **Green (Healthy)**: Job completed successfully within expected timeframe
- 🟡 **Yellow (Warning)**: Job is delayed but hasn't failed (1.5x expected frequency)
- 🔴 **Red (Failed)**: Job failed or hasn't run in 2x expected timeframe

## Security & Privacy

- **Local Storage Only**: All credentials stored in your browser's localStorage
- **No External Transmission**: Credentials only sent to your D365 environment
- **No Cloud Storage**: No data transmitted to external servers
- **Browser-Based**: Fully client-side application

## Development

Built with:
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **D365 OData API** for real-time data

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Troubleshooting

### Connection Issues

**"Connection failed" error:**
- Verify your environment URL is correct and accessible
- Check that your access token is valid and not expired
- Ensure your user/service account has appropriate permissions
- Try accessing the environment URL directly in your browser

**"No batch jobs found":**
- Verify your account has read access to batch job entities
- Check if batch jobs are actually configured in your environment
- Contact your D365 administrator for permission verification

### Performance Issues

**Slow loading:**
- Check your network connection to the D365 environment
- Verify the D365 environment is responding normally
- Consider the geographical distance to your D365 datacenter

## Support

For technical issues:
1. Check the browser console for error messages
2. Verify your D365 environment status
3. Test API access using tools like Postman
4. Contact your D365 system administrator for permission issues

## License

This tool is provided as-is for monitoring D365 environments. Ensure compliance with your organization's data access policies before use.