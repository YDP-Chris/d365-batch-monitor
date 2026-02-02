# PulseWatch

**Never miss a critical D365 batch job failure again.**

Real-time monitoring for Microsoft Dynamics 365 batch jobs with color-coded status indicators. Connect in 5 minutes, monitor 10 critical processes, catch issues before they impact your business.

[![Live Demo](https://img.shields.io/badge/🔴_Live_Demo-Try_Now-1E40AF)](https://d365-batch-monitor.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](#)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](#)

![PulseWatch Dashboard](https://via.placeholder.com/800x400/1E40AF/FFFFFF?text=PulseWatch+Dashboard+Screenshot)

## Why PulseWatch?

Your D365 batch jobs are the backbone of your business:
- **Customer invoices** that drive revenue 💰
- **Payroll calculations** that pay your team 👥
- **Inventory updates** that fulfill orders 📦
- **Financial reports** that inform decisions 📊

When these jobs fail, you usually discover it hours or days later—when the damage is already done.

**PulseWatch changes that.** Get real-time visibility with color-coded alerts:
- 🟢 **Green:** Job healthy (completed successfully)
- 🟡 **Yellow:** Warning (delayed but not failed)
- 🔴 **Red:** Failed (immediate attention required)

## ⚡ Quick Start

### 1. Connect to D365
```
Environment URL: https://yourenvironment.operations.dynamics.com
Access Method: Service Account or Personal Token
Setup Time: 5 minutes
```

### 2. Monitor Critical Jobs
- Ledger Journal Posting
- Customer Invoicing
- Inventory Closing
- Vendor Invoice Processing
- Payroll Calculation
- Financial Reporting
- Data Export to Warehouse
- Master Planning Run
- Financial Consolidation
- Bank Reconciliation

### 3. Stay Alert
Mobile-responsive dashboard works on any device. Check status during your commute, from home, anywhere you need peace of mind.

## 🚀 Features

### Real-Time Monitoring
Direct connection to D365 OData API provides live status updates for all critical batch processes.

### Secure & Private
- Credentials stored in browser localStorage only
- No data transmitted to external servers
- Direct browser-to-D365 connection
- Zero cloud storage or tracking

### Mobile-First Design
Responsive interface optimized for checking status on phones, tablets, and desktops.

### Enterprise-Ready
- Supports service account authentication
- Professional tool for D365 administrators
- Built with enterprise security practices
- No IT approval bottlenecks

### Zero Configuration
Pre-configured to monitor the 10 most critical batch jobs found in every D365 implementation.

## 🏗️ Built With

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for lightning-fast builds
- **D365 OData API** for real-time data

## 🔧 Development

```bash
# Clone repository
git clone https://github.com/YDP-Chris/d365-batch-monitor.git
cd d365-batch-monitor

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔐 Security & Compliance

PulseWatch follows security best practices:
- **Local-only credential storage** (localStorage)
- **Direct API connections** (no proxy servers)
- **Read-only access** to D365 data
- **Standard OAuth flows** for authentication
- **No external data transmission**

Perfect for organizations with strict data privacy requirements.

## 📖 Documentation

### Supported D365 Versions
- D365 Finance & Operations (Cloud)
- D365 Finance & Operations (On-premises with API access)
- Any D365 environment with OData API enabled

### Authentication Methods
- **Service Account:** Recommended for production use
- **Personal Token:** Good for testing and individual use
- **OAuth Flows:** Standard enterprise authentication

### API Requirements
- Read access to BatchJob entity
- OData endpoint availability
- Standard D365 security roles

## 🤝 Contributing

Found a bug? Want a feature? Contributions welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## ⭐ Support

If PulseWatch helps monitor your D365 environment, consider:
- ⭐ Starring this repository
- 🐛 Reporting issues you find
- 💡 Suggesting new features
- 📢 Sharing with other D365 professionals

---

**Built by D365 professionals, for D365 professionals.**

*Never miss another critical batch job failure.*