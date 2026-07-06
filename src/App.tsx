import { CSSProperties, ReactNode, useMemo, useState } from "react";

type View = "portfolio" | "company" | "risk" | "reporting";
type RiskTone = "low" | "medium" | "high";
type IconProps = { size?: number };

function makeIcon(label: string) {
  return function Icon({ size = 18 }: IconProps) {
    const style: CSSProperties = { width: size, height: size, fontSize: size };
    return <span className="app-icon" style={style} aria-hidden="true">{label}</span>;
  };
}

const I = {
  chart: makeIcon("analytics"), bell: makeIcon("notifications"), building: makeIcon("business"), calendar: makeIcon("calendar_today"), left: makeIcon("chevron_left"), right: makeIcon("chevron_right"), help: makeIcon("help"),
  download: makeIcon("download"), export: makeIcon("file_export"), file: makeIcon("description"), filter: makeIcon("filter_list"), history: makeIcon("history"), dashboard: makeIcon("dashboard"), line: makeIcon("show_chart"),
  more: makeIcon("more_horiz"), plus: makeIcon("add_circle"), sync: makeIcon("sync"), search: makeIcon("search"), settings: makeIcon("settings"), shield: makeIcon("security"), sliders: makeIcon("tune"), ai: makeIcon("auto_awesome"),
};

const nav = [
  { id: "portfolio" as const, label: "Portfolio", icon: I.dashboard },
  { id: "company" as const, label: "Company Deep-Dive", icon: I.building },
  { id: "risk" as const, label: "Risk & Reconciliation", icon: I.shield },
  { id: "reporting" as const, label: "Reporting", icon: I.chart },
];

const kpis = [
  { label: "Total AUM", value: "$1.42B", trend: "4.2%", tone: "up", progress: 74, accent: "blue" },
  { label: "Aggregated Revenue", value: "$482M", trend: "12.8%", tone: "up", progress: 50, accent: "blue" },
  { label: "Avg. EBITDA Margin", value: "24.5%", trend: "0.4%", tone: "down", progress: 24, accent: "navy" },
  { label: "Total Cash Runway", value: "18.2\nMo", target: "Target: 12.0", progress: 100, accent: "green" },
];

const holdings = [
  { initial: "V", company: "Vortex Logistics", sector: "Supply Chain", revenue: "$84.2M", delta: "+18.4%", ebitda: "$12.1M", cash: "$4.2M", risk: "Low" as RiskTone },
  { initial: "Q", company: "Quantum Labs", sector: "HealthTech", revenue: "$32.0M", delta: "-2.1%", ebitda: "$2.8M", cash: "($1.2M)", risk: "High" as RiskTone },
  { initial: "O", company: "Orbit Retail", sector: "E-commerce", revenue: "$112.9M", delta: "+4.5%", ebitda: "$34.2M", cash: "$21.0M", risk: "Medium" as RiskTone },
  { initial: "S", company: "Skyline Energy", sector: "Renewables", revenue: "$56.4M", delta: "+28.1%", ebitda: "$18.9M", cash: "$9.3M", risk: "Low" as RiskTone },
];

const notifications = [
  { title: "Audit Warning", body: "Quantum Labs cash reserve below threshold.", time: "2 hours ago", tone: "danger" },
  { title: "Report Finalized", body: "Q3 Consolidated P&L is now available.", time: "6 hours ago", tone: "success" },
];

const riskItems = [
  { company: "VoltGrid Systems", issue: "Covenant headroom below policy threshold", severity: "High", owner: "A. Ruiz", due: "Today" },
  { company: "AeroLogistics", issue: "Working capital bridge differs from bank feed", severity: "Medium", owner: "N. Shah", due: "Jul 8" },
  { company: "Harbor Foods", issue: "FX exposure missing hedge documentation", severity: "Medium", owner: "T. Okafor", due: "Jul 10" },
  { company: "Northstar Clinics", issue: "Provider payroll accrual variance", severity: "Low", owner: "M. Chen", due: "Jul 12" },
];


const reconciliationAlerts = [
  { priority: "CRITICAL", tone: "critical", company: "Helios Robotics", logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-1ZkPjhTsQDXVygwg-kwvJphweHFFNegHVjZNqyefdzbNHTbbn6MTl02MTTpv3kj82g5gimP14CYNVAQkjIG-FOKUc3iC-nOzPmcRQT3GWGB1Qf0vHQ2z-TdpE9J77p0MC_KQ7PDYi9iBSu3sOMvzAVECX8krdHizc-scRwXAx7WzS8_4PQmKVPw3ai2uXfw3O-JmmUGYvIiOk-4Yrj6w5JzYT97Tl4jQrYPq2XrcX72gRPRda9jwzqF5fqhumHb4cdXO2GypQ-QO", description: "Inter-company transfer mismatch detected in Q3", detail: "Variance: -$42,500.00", source: "NetSuite", sourceIcon: I.file },
  { priority: "WARNING", tone: "warning", company: "Veridian Bio", logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAg7YLRjw6SbGqODgOJIvRJ1_u4iqQfvNS2ShTjMoh8c5CPIUZdlU0EHW_YkYfiV2_J8afHunDrKgsTLMo4ef0GcHegVKZXcBu_Om4ZAuzG5_bCR8xKjw9vGTlIJQxieQYNWcYrQMnZQj3ueVNk8IEUqEc6MD8LeApASWDC6YTmHvFFJhjB_QSj30q0JNFY_d3WvZYzo2_obwjgDjY2sVBmcQ4_w70V623lVqwBAgCteQ0ZK-KwUVydGeIYt7ObfvuBWSt7tN4epCPJ", description: "Negative cash balance in subsidiary account 402", detail: "Threshold alert triggered", source: "Chase Business", sourceIcon: I.building },
  { priority: "STALE DATA", tone: "stale", company: "Apex Logistics", logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQlxxjrog1s-EKytQhFCnekHwZ2SaZXZ-WPF155NEtjb9BP1fOQrx-ZOuiIfGisanJTtmAauPPIOlwYEi2d85lOVP4aIjkBFrFcVy_ZehggKhDVRj5HS-7A4KeUY6kyDx8znEPSRAq4aMYpN81KKkBn6RR_PnywaRrQKvqmluHHg-JfvpIzpyoJaeIgr7rHm3pCHbCx_1exrWdrz7Q4b5pCsVAOv63oBvv1mXOzX14Ymp1qvdAdAbynejqFiVY2WrgcheTv1jeCrw8", description: "Payroll sync failure: Authentication expired", detail: "Last successful: 48h ago", source: "Gusto", sourceIcon: I.help },
  { priority: "CRITICAL", tone: "critical", company: "Core Foundry", logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1HvHXIAZJAAyOwRro2JpJZcuaKqLjsqNW59s11TjMZa2HP4EwXtfAGi3RjYWOK08iHo_bF92F5x5R7DdDVNLrTuJAdKemGQtLHNtvHrtQoYba5zcn-IbMgA89Otwx-N81cC2fYrgDsJk_5uuaauc1oJntEsMUqCYVxlTk7Tw1dz4nUEyq88jYkovuwuuZCIgwWHZaGB_ywYoNrWKM7e276jsFmrRmF9PhDD_owB8YxP9wtWVuPVsiElxngQ6P-dsHP66G6LFvRxPE", description: "Duplicate vendor payment detected", detail: "Potential overpayment: $12,000.00", source: "Amex Corporate", sourceIcon: I.file },
];
const deckSections = [
  { title: "Fund I Performance", slides: 12, freshness: "Live", owner: "IR", status: "Ready" },
  { title: "Portfolio Company Snapshots", slides: 18, freshness: "12 min", owner: "Ops", status: "Needs Review" },
  { title: "Exit Pipeline", slides: 7, freshness: "Live", owner: "Deals", status: "Ready" },
  { title: "Risk Appendix", slides: 9, freshness: "1 hr", owner: "Finance", status: "Draft" },
];

export function App() {
  const [view, setView] = useState<View>("company");
  const [query, setQuery] = useState("");
  const filteredHoldings = useMemo(() => holdings.filter((h) => `${h.company} ${h.sector} ${h.risk}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const isCompanyView = view === "company";

  return (
    <div className={view === "risk" ? "admin-shell risk-shell" : "admin-shell"}>
      <aside className="admin-sidebar">
        <div className="admin-brand"><h1>Keystone PE</h1><span>Institutional Admin</span></div>
        <nav className="admin-nav" aria-label="Primary">
          {nav.map((item) => {
            const Icon = item.icon;
            return <button className={view === item.id ? "admin-nav-item active" : "admin-nav-item"} key={item.id} onClick={() => setView(item.id)} type="button"><Icon size={24} /><span>{item.label}</span></button>;
          })}
        </nav>
        <div className="sidebar-bottom"><button className="report-button" type="button">Generate Report</button><div className="utility-links"><button type="button"><I.settings size={22} /> Settings</button><button type="button"><I.help size={22} /> Support</button></div></div>
      </aside>

      <main className={isCompanyView ? "admin-main company-mode" : "admin-main"}>
        <header className={view === "risk" ? "admin-topbar risk-topbar" : "admin-topbar"}>
          {view === "risk" ? <label className="risk-topbar-search"><I.search size={26} /><input placeholder="Search portfolio risks..." value={query} onChange={(event) => setQuery(event.target.value)} /></label> : <div className="topbar-left">{!isCompanyView && <h2>Keystone Dashboard</h2>}<label className="topbar-search"><I.search size={16} /><input placeholder="Search portfolio..." value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>}
          {view === "risk" ? <div className="topbar-actions risk-topbar-actions"><IconButton label="Notifications"><I.bell size={22} /></IconButton><IconButton label="History"><I.history size={22} /></IconButton><IconButton label="Download"><I.download size={22} /></IconButton><span className="topbar-separator" /><button className="workspace-button risk-workspace-button" type="button">Create New Workspace</button><img className="avatar" alt="Portfolio administrator" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7u4KNwRxERnnBptx-nCifawh6jwZfmqWVRNMsE2dk4wPudG6GmTmFT8c5lXerGe-04KjK48RyO-Fu9OEmztrJBXvTOxX2KKW6kEKFr7N1JsaeDrFdTp8UTksc4T_et8lXFdStkJ1qZpzRwWG3B1ZwVlhRBBkZ710d4F6kR-rilrgmc2iWTkv7HGez9_AijoWV1AlZvwSKPfG18Ho3AW28D0E2dm3pHmsMHRYbrG9zxAs9KDdi0IM2Jo6mPxm-_Iz6ZPiHano1HAGs" /></div> : <div className="topbar-actions">{!isCompanyView && <button className="workspace-button" type="button">Create New Workspace</button>}<IconButton label="Notifications"><I.bell size={22} /></IconButton><IconButton label="History"><I.history size={22} /></IconButton><IconButton label="Download"><I.download size={22} /></IconButton><span className="topbar-separator" /><img className="avatar" alt="Portfolio administrator" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATCgb9-chVriV1yBIrzEgFpSF_YKU_UtyZpqBsVgBcdmZsWu58Rf-xAD-S92ynjZ_Xb9LZZ_lAhg_W5MYmzYzNbOIndCmm_w1yT31fii6PuR7L1uZwGqEKGnvAXnf5Y42MUJTLJRVbJLvRTHD5kHOW1B5Wq580M1J3draQiV5usLtQ0ggwOOjmJaoGlcnPte3AgkHVmHz8mo9I_PY-bIWBKbuiOToHPUOfzgx-9G9K2PoJ4WYvXeFiRZt6jwNyJrNbVJl7niPsk1mA" />{isCompanyView && <strong className="admin-name">Admin</strong>}</div>}
        </header>
        {view === "portfolio" && <PortfolioOverview holdings={filteredHoldings} />}
        {view === "company" && <CompanyDeepDive />}
        {view === "risk" && <RiskReconciliation />}
        {view === "reporting" && <ReportingBuilder />}
        {!isCompanyView && view !== "risk" && <footer className="admin-footer"><div><span>System Status: <strong>Operational</strong></span><i /><span>Last Synced: 14:02 EST</span></div><div><a href="#">Legal</a><a href="#">Privacy Policy</a><a href="#">API Documentation</a></div></footer>}
      </main>
    </div>
  );
}

function PortfolioOverview({ holdings: visibleHoldings }: { holdings: typeof holdings }) {
  return <div className="portfolio-page"><div className="portfolio-heading-row"><div><h3>Portfolio Overview</h3><p>Real-time aggregate data across 24 active holdings.</p></div><DateFilter /></div><div className="kpi-grid">{kpis.map((kpi) => <OverviewKpi key={kpi.label} {...kpi} />)}</div><div className="portfolio-layout"><section className="portfolio-primary"><section className="chart-panel"><div className="panel-title-row"><h4>Aggregated Portfolio Performance</h4><div className="legend-row"><span><i className="actual" /> Actual</span><span><i className="forecast" /> Forecast</span></div></div><div className="line-chart"><svg viewBox="0 0 1000 240" role="img"><defs><linearGradient id="portfolioGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#003ec7" stopOpacity="0.18" /><stop offset="100%" stopColor="#ffffff" stopOpacity="0" /></linearGradient></defs>{[188, 148, 108, 68].map((y) => <line key={y} x1="0" x2="1000" y1={y} y2={y} />)}<path className="area" d="M0,188 Q110,170 220,181 T440,132 T640,121 T820,76 T1000,92 V240 H0 Z" /><path className="line" d="M0,188 Q110,170 220,181 T440,132 T640,121 T820,76 T1000,92" /></svg><div className="chart-labels">{["Nov 22", "Jan 23", "Mar 23", "May 23", "Jul 23", "Sep 23", "Oct 23"].map((label) => <span key={label}>{label}</span>)}</div></div></section><HoldingsTable holdings={visibleHoldings} /></section><aside className="portfolio-rail"><QuickActions /><SystemNotifications /><MarketPulse /></aside></div></div>;
}

function CompanyDeepDive() {
  return <div className="company-page">
    <div className="company-profile">
      <div className="company-profile-main">
        <div className="company-logo"><img alt="AeroLogistics logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUaCYaiQfRv37m_jwaH186BAJ7-WJKSGvm__Yo4wgCm_2JgHJAegbYQAp8oV_2lS0qpBrBNrVJu_iYmef1X-Uel-HN1m2BwzmwdwZ8DYEipmNlJpabEKzjwpF4h_x0UNt940Ji4dZsZHNETUd7JKWYThMOzj-TMehLrJf5t9tIfzXkOPkDHR0YAEw_ND6G4Hzf0fNnNgc1mRxX5ouWEd0CaG72G9JJU8b04XdNSXPKae3ug4BfJelLB_NPiz3HnsxPRLQr_g4_qFdT" /></div>
        <div><div className="company-title-row"><h3>AeroLogistics Inc.</h3><span className="integration-pill"><i /> Integrated</span></div><p>Series C | Logistics &amp; Supply Chain Infrastructure | Austin, TX</p></div>
      </div>
      <button className="monthly-pack" type="button"><I.download size={18} /> Company Monthly Pack</button>
    </div>
    <div className="company-tabs">{["Financials", "Payroll", "Banking", "Settings"].map((tab) => <button className={tab === "Financials" ? "active" : ""} key={tab} type="button">{tab}</button>)}</div>
    <div className="company-grid">
      <div className="company-left">
        <section className="company-card revenue-card">
          <div className="company-card-head"><div><h4>Revenue vs. Budget</h4><p>Monthly variance analysis (USD Millions)</p></div><div className="company-legend"><span><i className="actual" />Actual</span><span><i className="budget" />Budget</span></div></div>
          <div className="bar-chart">{[["JAN", 65, 60], ["FEB", 72, 70], ["MAR", 85, 80], ["APR", 78, 85], ["MAY", 92, 88], ["JUN", 88, 95]].map(([month, actual, budget]) => <div className="bar-month" key={month as string}><div className="bar-pair"><i className="actual" style={{ height: `${actual}%` }} /><i className="budget" style={{ height: `${budget}%` }} /></div><span>{month}</span></div>)}</div>
        </section>
        <section className="company-card bridge-card">
          <h4>Q2 EBITDA Bridge</h4>
          <div className="bridge-chart">{[["Opening", "$2.4M", "opening", 132, 0], ["Gross Margin", "+$0.8M", "good", 50, -35], ["S&M Ops", "-$0.3M", "bad", 34, -18], ["R&D", "-$0.1M", "bad", 26, -8], ["Current", "$2.8M", "current", 166, 8]].map(([label, value, tone, height, offset]) => <div className="bridge-step" key={label as string}><div className={`bridge-bar ${tone}`} style={{ height: `${height}px`, transform: `translateY(${offset}px)` }}><span>{value}</span></div><em>{label}</em></div>)}</div>
        </section>
      </div>
      <aside className="company-right">
        <section className="company-card integrations-card"><h4>System Integrations</h4><div className="integration-list"><IntegrationRow icon="account_balance" name="QuickBooks" status="Healthy" tone="healthy" /><IntegrationRow icon="payments" name="Mercury" status="Healthy" tone="healthy" /><IntegrationRow icon="badge" name="Gusto" status="Syncing" tone="syncing" /></div></section>
        <section className="company-card anomalies-card"><div className="anomaly-head"><h4>Recent Anomalies</h4><span>3 Flagged</span></div><Anomaly title="Uncategorized payroll expense" detail={"TXN-90210 \u2022 $14,250.00"} /><Anomaly title="Duplicate SaaS invoice" detail={"AWS-JUN-23 \u2022 $8,400.00"} /><Anomaly title="Merchant Mismatch" detail={"STRIPE-FEE-88 \u2022 $241.10"} /><button type="button">View All Exceptions</button></section>
        <section className="hygiene-card"><div className="hygiene-head"><h4>Data Hygiene Score</h4><I.settings size={22} /></div><div className="score-row"><strong>98.4</strong><span>/ 100</span></div><div className="score-track"><i /></div><p>Your financial data is highly reconciled and ready for audit.</p></section>
      </aside>
    </div>
  </div>;
}

function IntegrationRow({ icon, name, status, tone }: { icon: string; name: string; status: string; tone: "healthy" | "syncing" }) {
  return <div className="integration-row"><div><span className="integration-icon"><i className="app-icon">{icon}</i></span><strong>{name}</strong></div><em className={tone}><i className="app-icon">{tone === "healthy" ? "check_circle" : "sync"}</i>{status}</em></div>;
}

function Anomaly({ title, detail }: { title: string; detail: string }) {
  return <div className="anomaly-row"><div><strong>{title}</strong><span>{detail}</span></div><i className="app-icon">warning</i></div>;
}
function RiskReconciliation() {
  return <div className="risk-center-page"><div className="risk-center-inner"><div className="risk-center-heading"><div><h3>Risk & Reconciliation Center</h3><p>Real-time anomaly detection and data integrity monitoring.</p></div><div className="risk-status-row"><span><i />System Health:<br />Optimal</span><span>Last Sync: 4m<br />ago</span></div></div><div className="risk-kpi-grid"><article className="risk-kpi-card"><p>Total Flagged Issues</p><div className="risk-kpi-value"><strong>24</strong><em><I.line size={18} />12%</em></div><div className="risk-split"><span><b>Critical</b><strong>08</strong></span><i /><span><b>Warning</b><strong>16</strong></span></div></article><article className="risk-kpi-card"><p>Active Data Syncs</p><div className="risk-kpi-value"><strong>144</strong></div><small><I.sync size={18} />Across 18 portfolios</small></article><article className="risk-kpi-card"><p>Hygiene Score</p><div className="risk-hygiene-row"><strong>94.2%</strong><span><i /></span></div><small><I.settings size={18} />Target Threshold:<br />&gt;90%</small></article><article className="risk-outlier-card"><I.sliders size={76} /><p>Unresolved Outliers</p><strong>04</strong><button type="button">Action Items <I.right size={24} /></button></article></div><div className="risk-main-grid"><section className="risk-coverage-panel"><div className="risk-panel-title"><h4>Data Coverage</h4><button type="button" aria-label="More options"><I.more size={24} /></button></div><div className="risk-donut-wrap"><div className="risk-donut"><svg viewBox="0 0 36 36" role="img" aria-label="Data coverage integrity"><circle cx="18" cy="18" r="15.915" /><circle className="donut-blue" cx="18" cy="18" r="15.915" /><circle className="donut-slate" cx="18" cy="18" r="15.915" /><circle className="donut-red" cx="18" cy="18" r="15.915" /></svg><div><strong>100%</strong><span>Integrity</span></div></div><div className="risk-legend"><RiskLegend color="blue" label="Accounting (NetSuite)" value="98.2%" /><RiskLegend color="slate" label="Banking (Chase/Amex)" value="92.4%" /><RiskLegend color="red" label="Payroll (Gusto)" value="88.7%" /></div></div></section><section className="risk-alerts-panel"><div className="risk-alerts-header"><div><h4>Reconciliation Alerts</h4><div className="risk-tabs"><button className="active" type="button">All</button><button type="button">Critical</button><button type="button">Pending</button></div></div><button type="button">View All History</button></div><div className="risk-table-wrap"><table className="risk-alerts-table"><thead><tr><th>Priority</th><th>Company</th><th>Description</th><th>Source</th><th>Actions</th></tr></thead><tbody>{reconciliationAlerts.map((alert) => <RiskAlertRow key={alert.company} alert={alert} />)}</tbody></table></div></section></div></div></div>;
}

function RiskLegend({ color, label, value }: { color: string; label: string; value: string }) {
  return <div><span><i className={color} />{label}</span><strong>{value}</strong></div>;
}

function RiskAlertRow({ alert }: { alert: typeof reconciliationAlerts[number] }) {
  const SourceIcon = alert.sourceIcon;
  return <tr><td><span className={`risk-priority ${alert.tone}`}>{alert.priority}</span></td><td><div className="risk-company"><img alt={`${alert.company} logo`} src={alert.logo} /><strong>{alert.company}</strong></div></td><td><p>{alert.description}</p><small>{alert.detail}</small></td><td><div className="risk-source"><SourceIcon size={18} /><span>{alert.source}</span></div></td><td><div className="risk-actions"><button type="button">Assign</button><button type="button">Resolve</button></div></td></tr>;
}
function ReportingBuilder() {
  return <div className="regular-page"><div className="regular-hero reporting-hero"><div><span>Reporting & Deck Builder</span><h3>Q3 Board Pack</h3><p>Investor-ready materials generated from live portfolio data, reconciled operating metrics, and approved narrative blocks.</p></div><button className="primary" type="button"><I.ai size={16} /> Generate Draft</button></div><div className="regular-grid two-one"><section className="regular-panel span-2"><SectionHeader eyebrow="Assembly" title="Deck Sections" icon={<I.file size={18} />} /><div className="deck-list">{deckSections.map((section) => <div className="deck-row" key={section.title}><div className="slide-thumb"><I.file size={20} /></div><div><strong>{section.title}</strong><span>{section.slides} slides - {section.owner}</span></div><span className="mono-value">{section.freshness}</span><StatusPill status={section.status} /></div>)}</div></section><section className="regular-panel"><SectionHeader eyebrow="Distribution" title="Recipient Groups" icon={<I.download size={18} />} /><AlertLine title="Investment Committee" body="11 recipients, watermark enabled." tone="good" /><AlertLine title="Limited Partners" body="42 recipients, Q&A appendix hidden." tone="neutral" /><AlertLine title="Operating Partners" body="8 recipients, editable model attached." tone="warn" /></section></div></div>;
}

function OverviewKpi({ label, value, trend, tone, target, progress, accent }: { label: string; value: string; trend?: string; tone?: string; target?: string; progress: number; accent: string }) {
  return <article className="overview-kpi"><p>{label}</p><div className="kpi-value-row"><strong>{value.split("\n").map((line) => <span key={line}>{line}</span>)}</strong>{trend && <em className={tone === "down" ? "down" : "up"}>{tone === "down" ? "-" : "+"} {trend}</em>}{target && <small>{target}</small>}</div><div className="kpi-progress"><span className={accent} style={{ width: `${progress}%` }} /></div></article>;
}
function DateFilter() { return <div className="date-filter" aria-label="Date range">{["7D", "30D", "90D", "YTD"].map((item) => <button className={item === "30D" ? "selected" : ""} type="button" key={item}>{item}</button>)}<span /><button className="date-range" type="button"><I.calendar size={15} /> Oct 1 - Oct 31, 2023</button></div>; }
function HoldingsTable({ holdings: visibleHoldings }: { holdings: typeof holdings }) { return <section className="holdings-panel"><div className="holdings-header"><h4>Holdings Detail</h4><button type="button"><I.filter size={16} /> Advanced Filter</button></div><div className="holdings-scroll"><table className="holdings-table"><thead><tr><th>Company Name</th><th>Sector</th><th>Revenue (v. LY)</th><th>EBITDA</th><th>Net Cash</th><th>Risk Status</th></tr></thead><tbody>{visibleHoldings.map((h) => <tr key={h.company}><td><div className="company-cell"><span>{h.initial}</span><strong>{h.company}</strong></div></td><td>{h.sector}</td><td className="numeric"><span>{h.revenue}</span><em className={h.delta.startsWith("-") ? "negative" : "positive"}>{h.delta}</em></td><td className="numeric">{h.ebitda}</td><td className="numeric">{h.cash}</td><td><RiskChip tone={h.risk}>{h.risk}</RiskChip></td></tr>)}</tbody></table></div><div className="holdings-footer"><span>Showing {visibleHoldings.length} of 24 companies</span><div><button disabled type="button"><I.left size={18} /></button><button type="button"><I.right size={18} /></button></div></div></section>; }
function QuickActions() { return <section className="quick-actions"><h4>Quick Actions</h4><button className="primary" type="button"><I.plus size={24} /> New Acquisition</button><button type="button"><I.export size={24} /> Export Portfolio Data</button><button type="button"><I.sync size={24} /> Sync All Systems</button></section>; }
function SystemNotifications() { return <section className="notifications-panel"><h4>System Notifications</h4>{notifications.map((item) => <div className="notification" key={item.title}><span className={item.tone} /><div><strong>{item.title}</strong><p>{item.body}</p><small>{item.time}</small></div></div>)}<button type="button">View All Logs</button></section>; }
function MarketPulse() { return <section className="market-pulse"><img alt="Abstract steel and glass office architecture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTHbgEmv3D4VTQrZMjbKRrsyE7bXGCIuX3HPb47EFNpWoihauTkeJUVzOcZMgvjrkFRNcIGG9BIB91fnvYv64G80B7p_zkP-T9xrQtyG_tFQ3yFR_7Oy0q1JMEXPH8kXfaoVyZGnxz58z9923v3s9Pl20SDwWubOEnZDhOOgOAU7Mg3GENBmXXc8rsdaPglUc-KlbE1gbJS2cppgrUxoIVWMpakelpon9sM6qW7hLpIX0I9oXQ2W-M09ZQKmM00zGdQm-TuOGTFgBg" /><div><span>Keystone Intelligence</span><strong>Automated Market Pulse</strong></div></section>; }
function MiniKpi({ label, value, detail, tone }: { label: string; value: string; detail: string; tone: "good" | "neutral" }) { return <article className="mini-kpi"><span>{label}</span><strong>{value}</strong><small className={tone}>{detail}</small></article>; }
function SectionHeader({ eyebrow, title, icon }: { eyebrow: string; title: string; icon: ReactNode }) { return <div className="section-header"><span>{eyebrow}</span><h4>{icon}{title}</h4></div>; }
function MetricTile({ label, value, detail }: { label: string; value: string; detail: string }) { return <div className="metric-tile"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>; }
function Milestone({ index, title, status }: { index: number; title: string; status: string }) { return <div className="milestone"><span>{index}</span><strong>{title}</strong><small>{status}</small></div>; }
function AlertLine({ title, body, tone }: { title: string; body: string; tone: "good" | "warn" | "neutral" }) { return <div className={`alert-line ${tone}`}><i /><div><strong>{title}</strong><span>{body}</span></div></div>; }
function StatusPill({ status }: { status: string }) { return <RiskChip tone={status === "Ready" ? "low" : status === "Draft" ? "medium" : "high"}>{status}</RiskChip>; }
function IconButton({ label, children }: { label: string; children: ReactNode }) { return <button className="topbar-icon" type="button" aria-label={label}>{children}</button>; }
function RiskChip({ tone, children }: { tone: RiskTone; children: ReactNode }) { return <span className={`risk-chip ${tone}`}>{children}</span>; }


