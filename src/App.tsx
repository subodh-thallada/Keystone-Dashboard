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

const deckSections = [
  { title: "Fund I Performance", slides: 12, freshness: "Live", owner: "IR", status: "Ready" },
  { title: "Portfolio Company Snapshots", slides: 18, freshness: "12 min", owner: "Ops", status: "Needs Review" },
  { title: "Exit Pipeline", slides: 7, freshness: "Live", owner: "Deals", status: "Ready" },
  { title: "Risk Appendix", slides: 9, freshness: "1 hr", owner: "Finance", status: "Draft" },
];

export function App() {
  const [view, setView] = useState<View>("portfolio");
  const [query, setQuery] = useState("");
  const filteredHoldings = useMemo(() => holdings.filter((h) => `${h.company} ${h.sector} ${h.risk}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="admin-shell">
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

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left"><h2>Keystone Dashboard</h2><label className="topbar-search"><I.search size={16} /><input placeholder="Search portfolio..." value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
          <div className="topbar-actions"><button className="workspace-button" type="button">Create New Workspace</button><span className="topbar-separator" /><IconButton label="Notifications"><I.bell size={22} /></IconButton><IconButton label="History"><I.history size={22} /></IconButton><IconButton label="Download"><I.download size={22} /></IconButton><img className="avatar" alt="Portfolio administrator" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCufBkgz8gxsVPXneQdh_JhOyzem-QZCk1F17QRmQDhBqZyk5nryYRqe125Rc3Vv4o2uX3ROl_QF4CuA-ucrKtIq1xgEq5XhaUN6ntFRSDZCkAJAVFhijxQxqFNQBx6GFXr3YirNoyo5whf9Q53lxST00AiyF2YUmsoiSPckn7BF74e18M4C5j1XYiyvQqQ2Arzv6mpelZVt9DgXPuWVUZiP38AEijfS1DxKPUkODN3jK5nsQk5r8F-WjWXJDlLSEkI6zTeSUZ2rxv6" /></div>
        </header>
        {view === "portfolio" && <PortfolioOverview holdings={filteredHoldings} />}
        {view === "company" && <CompanyDeepDive />}
        {view === "risk" && <RiskReconciliation />}
        {view === "reporting" && <ReportingBuilder />}
        <footer className="admin-footer"><div><span>System Status: <strong>Operational</strong></span><i /><span>Last Synced: 14:02 EST</span></div><div><a href="#">Legal</a><a href="#">Privacy Policy</a><a href="#">API Documentation</a></div></footer>
      </main>
    </div>
  );
}

function PortfolioOverview({ holdings: visibleHoldings }: { holdings: typeof holdings }) {
  return <div className="portfolio-page"><div className="portfolio-heading-row"><div><h3>Portfolio Overview</h3><p>Real-time aggregate data across 24 active holdings.</p></div><DateFilter /></div><div className="kpi-grid">{kpis.map((kpi) => <OverviewKpi key={kpi.label} {...kpi} />)}</div><div className="portfolio-layout"><section className="portfolio-primary"><section className="chart-panel"><div className="panel-title-row"><h4>Aggregated Portfolio Performance</h4><div className="legend-row"><span><i className="actual" /> Actual</span><span><i className="forecast" /> Forecast</span></div></div><div className="line-chart"><svg viewBox="0 0 1000 240" role="img"><defs><linearGradient id="portfolioGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#003ec7" stopOpacity="0.18" /><stop offset="100%" stopColor="#ffffff" stopOpacity="0" /></linearGradient></defs>{[188, 148, 108, 68].map((y) => <line key={y} x1="0" x2="1000" y1={y} y2={y} />)}<path className="area" d="M0,188 Q110,170 220,181 T440,132 T640,121 T820,76 T1000,92 V240 H0 Z" /><path className="line" d="M0,188 Q110,170 220,181 T440,132 T640,121 T820,76 T1000,92" /></svg><div className="chart-labels">{["Nov 22", "Jan 23", "Mar 23", "May 23", "Jul 23", "Sep 23", "Oct 23"].map((label) => <span key={label}>{label}</span>)}</div></div></section><HoldingsTable holdings={visibleHoldings} /></section><aside className="portfolio-rail"><QuickActions /><SystemNotifications /><MarketPulse /></aside></div></div>;
}

function CompanyDeepDive() {
  return <div className="regular-page"><div className="regular-hero"><div><span>Company Deep-Dive</span><h3>AeroLogistics Inc.</h3><p>Operational plan, trading performance, covenant coverage, and value creation initiatives for the active industrial technology platform.</p></div><div className="hero-buttons"><button type="button"><I.file size={16} /> Upload QBR</button><button className="primary" type="button"><I.download size={16} /> Export Pack</button></div></div><div className="regular-kpi-grid"><MiniKpi label="TTM Revenue" value="$412M" detail="+9.8% vs. plan" tone="good" /><MiniKpi label="Adj. EBITDA" value="$76M" detail="18.4% margin" tone="good" /><MiniKpi label="Net Leverage" value="3.8x" detail="0.4x lower QoQ" tone="good" /><MiniKpi label="Runway" value="21 mo" detail="Board target met" tone="neutral" /></div><div className="regular-grid two-one"><section className="regular-panel span-2"><SectionHeader eyebrow="Operating Metrics" title="Quarterly Performance" icon={<I.line size={18} />} /><div className="metric-strip">{[["Revenue", "$109M", "ahead of plan"], ["Gross Margin", "38.4%", "ahead of plan"], ["On-time Delivery", "96.2%", "above target"], ["Churn", "2.1%", "below plan"], ["Safety Incidents", "0", "clean quarter"]].map(([label, value, detail]) => <MetricTile key={label} label={label} value={value} detail={detail} />)}</div><div className="milestone-row">{[["ERP cutover", "Complete"], ["Pricing reset", "In progress"], ["Dallas add-on", "LOI"], ["Debt refi", "Modeling"], ["Exit readiness", "Q4"]].map(([title, status], index) => <Milestone key={title} index={index + 1} title={title} status={status} />)}</div></section><section className="regular-panel"><SectionHeader eyebrow="Alerts" title="Attention Required" icon={<I.shield size={18} />} /><AlertLine title="Inventory reserve variance" body="$2.4M variance requires controller sign-off." tone="warn" /><AlertLine title="Customer concentration" body="Top customer is 18.6% of ARR after expansion." tone="neutral" /><AlertLine title="Integration synergy" body="$4.8M run-rate captured against $6.2M plan." tone="good" /></section></div></div>;
}

function RiskReconciliation() {
  return <div className="regular-page"><div className="portfolio-heading-row regular-heading"><div><h3>Risk & Reconciliation</h3><p>Exception management, control evidence, and source-system matching across the portfolio.</p></div><button className="page-action" type="button"><I.sync size={16} /> Sync Sources</button></div><div className="regular-grid two-one"><section className="regular-panel span-2"><SectionHeader eyebrow="Reconciliation" title="Exception Queue" icon={<I.shield size={18} />} /><div className="queue-list">{riskItems.map((item) => <div className="queue-row" key={item.issue}><div><strong>{item.issue}</strong><span>{item.company}</span></div><RiskChip tone={item.severity.toLowerCase() as RiskTone}>{item.severity}</RiskChip><span>{item.owner}</span><span>{item.due}</span><button type="button" aria-label="More options"><I.more size={16} /></button></div>)}</div></section><section className="regular-panel"><SectionHeader eyebrow="Risk Heat" title="Exposure by Category" icon={<I.sliders size={18} />} /><div className="heat-list">{[["Liquidity", 78], ["Covenants", 64], ["Reporting", 42], ["Cyber", 36], ["ESG", 22]].map(([label, value]) => <div className="heat-row" key={label}><span>{label}</span><div><i style={{ width: `${value}%` }} /></div><strong>{value}</strong></div>)}</div></section></div></div>;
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
