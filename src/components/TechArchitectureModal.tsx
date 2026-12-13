import React, { useState } from 'react';
import { X, Layers, Server, Cpu, Database, Truck, CreditCard, ShieldCheck, Terminal, GitBranch, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

interface TechArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TechArchitectureModal: React.FC<TechArchitectureModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'architecture' | 'factory' | 'git'>('timeline');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight">System Architecture & Engineering Roadmap</h2>
              <p className="text-xs text-slate-400">MedusaJS Engine • PostgreSQL • Shiprocket • Indian GST • Oracle Cloud Always Free</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 px-6 gap-2 pt-2">
          {[
            { id: 'timeline', label: 'Development Timeline', icon: Clock },
            { id: 'architecture', label: 'Tech Stack & Cost', icon: Server },
            { id: 'factory', label: 'Factory & Fabric Specs', icon: Cpu },
            { id: 'git', label: 'Local Dev & GitHub', icon: GitBranch },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-lg transition-colors border-b-2 ${
                  active 
                    ? 'border-emerald-500 text-emerald-400 bg-slate-900' 
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 text-sm space-y-6">

          {/* TAB 1: TIMELINE */}
          {activeTab === 'timeline' && (
            <div className="space-y-6">
              <div className="p-4 bg-emerald-950/40 border border-emerald-800/40 rounded-xl text-emerald-300 text-xs flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold text-emerald-200">Tech Lead Roadmap (10-Week Full Delivery Lifecycle):</strong>
                  As requested, development initiates with the core database and commerce backend models, followed by logistics, GST calculation, payments, and the responsive Stitch apparel interface.
                </div>
              </div>

              <div className="relative border-l-2 border-slate-800 ml-4 space-y-8 pl-6">
                {[
                  {
                    phase: 'Phase 1: Database & Core Data Modeling',
                    duration: 'Weeks 1 - 2',
                    status: 'Active / Implemented',
                    statusColor: 'bg-emerald-500 text-slate-950',
                    items: [
                      'PostgreSQL Relational Schema (Products, Variants, Inventory, Customers, Orders)',
                      'Fabric Specification Modeling: GSM, Lea Count, Yarn Count (Ne/Nm), SPI, EPI, PPI, Twist, Width',
                      'JWT Authentication & Role-Based Access Control (Customer vs Admin)',
                      'In-memory & Relational data store seed with 6 rich apparel staples',
                    ],
                  },
                  {
                    phase: 'Phase 2: Commerce Logic, GST Tax Engine & Logistics',
                    duration: 'Weeks 3 - 4',
                    status: 'Active / Implemented',
                    statusColor: 'bg-emerald-500 text-slate-950',
                    items: [
                      'Indian Apparel GST Engine (Apparel <= ₹1000 = 5% GST, > ₹1000 = 12% GST)',
                      'Intra-state (CGST + SGST) vs Inter-state (IGST) real-time state calculation',
                      'Shiprocket Courier integration (Delhivery, Blue Dart, DTDC rates & AWB generation)',
                      'Order state machine: Placed -> Quality Checked -> Picked Up -> In Transit -> Delivered',
                    ],
                  },
                  {
                    phase: 'Phase 3: Search, Payments & Email Infrastructure',
                    duration: 'Week 5',
                    status: 'Active / Implemented',
                    statusColor: 'bg-emerald-500 text-slate-950',
                    items: [
                      'Meilisearch-compatible instant search with typo-tolerance & GSM facet distribution',
                      'Razorpay Payment Gateway (UPI, Netbanking, Cards) with signature verification',
                      'Stripe Payment Intent adapter for international cards',
                      'Resend transactional email service for order receipts & dispatch notices',
                    ],
                  },
                  {
                    phase: 'Phase 4: Responsive Web Platform (Stitch UI Design)',
                    duration: 'Weeks 6 - 7',
                    status: 'Active / Implemented',
                    statusColor: 'bg-emerald-500 text-slate-950',
                    items: [
                      'Responsive Stitch apparel storefront with fabric tech pack drawers',
                      'Faceted filtering: Category, GSM brackets (<200 Light, 200-270 Med, 280+ Heavy)',
                      'Cart drawer with real-time coupon validations & tax calculations',
                      'Medusa-style Admin Portal with inventory matrix and AWB tracking trigger',
                    ],
                  },
                  {
                    phase: 'Phase 5: Local Testing & Git Versioning',
                    duration: 'Week 8',
                    status: 'Active / Implemented',
                    statusColor: 'bg-emerald-500 text-slate-950',
                    items: [
                      'Docker Compose orchestration (PostgreSQL 16 + Meilisearch + App container)',
                      'Local testing scripts and endpoint verification',
                      'Push code to GitHub repository with clean modular commit history',
                    ],
                  },
                  {
                    phase: 'Phase 6: Cloud Deployment & Production Hardening',
                    duration: 'Weeks 9 - 10',
                    status: 'Planned (Next Step)',
                    statusColor: 'bg-slate-700 text-slate-300',
                    items: [
                      'Deploy Docker Compose stack to Oracle Cloud VM (Ampere A1 Always Free)',
                      'Configure OCI Object Storage bucket for garment media assets',
                      'Attach Cloudflare DNS, CDN edge caching, and free SSL',
                      'Setup Prometheus & Grafana monitoring dashboards',
                    ],
                  },
                ].map((step, idx) => (
                  <div key={idx} className="relative group">
                    <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-emerald-500 group-hover:scale-125 transition-transform" />
                    <div className="flex items-center justify-between gap-4 mb-1">
                      <h3 className="font-bold text-slate-100">{step.phase}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400 font-mono">{step.duration}</span>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${step.statusColor}`}>
                          {step.status}
                        </span>
                      </div>
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                      {step.items.map((item, i) => (
                        <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                          <ArrowRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: ARCHITECTURE & COST */}
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-xl">
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Estimated Monthly Hosting</div>
                  <div className="text-3xl font-extrabold text-emerald-400 mt-1">₹0 / month</div>
                  <div className="text-xs text-slate-400 mt-2">100% within Oracle Cloud Always Free & Vercel Free Tiers.</div>
                </div>
                <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-xl">
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Compute Infrastructure</div>
                  <div className="text-lg font-bold text-slate-200 mt-1">Oracle Ampere A1 (ARM64)</div>
                  <div className="text-xs text-slate-400 mt-2">4 OCPU, 24 GB RAM, 200 GB NVMe Storage</div>
                </div>
                <div className="p-4 bg-slate-800/60 border border-slate-700/60 rounded-xl">
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Database & Cache</div>
                  <div className="text-lg font-bold text-slate-200 mt-1">PostgreSQL 16 + Meilisearch</div>
                  <div className="text-xs text-slate-400 mt-2">Docker containerized with daily pg_dump to block storage</div>
                </div>
              </div>

              <div className="overflow-x-auto border border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                    <tr>
                      <th className="py-2.5 px-4">Component</th>
                      <th className="py-2.5 px-4">Technology</th>
                      <th className="py-2.5 px-4">Cloud / Host</th>
                      <th className="py-2.5 px-4">Monthly Cost</th>
                      <th className="py-2.5 px-4">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 font-mono text-slate-300">
                    <tr>
                      <td className="py-2.5 px-4 font-bold text-emerald-400">Commerce Engine</td>
                      <td className="py-2.5 px-4">MedusaJS / Express.js (Node 20)</td>
                      <td className="py-2.5 px-4">Oracle Cloud A1 VM (Docker)</td>
                      <td className="py-2.5 px-4 text-emerald-400">₹0</td>
                      <td className="py-2.5 px-4 text-slate-400">Core business logic & REST APIs</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-bold text-emerald-400">Primary Database</td>
                      <td className="py-2.5 px-4">PostgreSQL 16 (TypeORM/Drizzle)</td>
                      <td className="py-2.5 px-4">Oracle Cloud VM (Docker)</td>
                      <td className="py-2.5 px-4 text-emerald-400">₹0</td>
                      <td className="py-2.5 px-4 text-slate-400">Apparel products, variants, orders, GST records</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-bold text-emerald-400">Search Engine</td>
                      <td className="py-2.5 px-4">Meilisearch v1.6</td>
                      <td className="py-2.5 px-4">Oracle Cloud VM (Docker)</td>
                      <td className="py-2.5 px-4 text-emerald-400">₹0</td>
                      <td className="py-2.5 px-4 text-slate-400">Instant product lookup & GSM facet distribution</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-bold text-emerald-400">Logistics & Shipping</td>
                      <td className="py-2.5 px-4">Shiprocket API</td>
                      <td className="py-2.5 px-4">External API</td>
                      <td className="py-2.5 px-4 text-emerald-400">₹0 (Free tier)</td>
                      <td className="py-2.5 px-4 text-slate-400">AWB generation, Delhivery/BlueDart live tracking</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-bold text-emerald-400">Payment Gateway</td>
                      <td className="py-2.5 px-4">Razorpay + Stripe</td>
                      <td className="py-2.5 px-4">External Gateway</td>
                      <td className="py-2.5 px-4 text-emerald-400">Per-tx fee only</td>
                      <td className="py-2.5 px-4 text-slate-400">UPI, NetBanking, Domestic & Global Cards</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-bold text-emerald-400">Media Storage</td>
                      <td className="py-2.5 px-4">OCI Object Storage (S3-compatible)</td>
                      <td className="py-2.5 px-4">Oracle Cloud Always Free</td>
                      <td className="py-2.5 px-4 text-emerald-400">₹0 (10GB free)</td>
                      <td className="py-2.5 px-4 text-slate-400">High-res garment photos & tech packs</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-bold text-emerald-400">Transactional Email</td>
                      <td className="py-2.5 px-4">Resend API</td>
                      <td className="py-2.5 px-4">Resend Cloud</td>
                      <td className="py-2.5 px-4 text-emerald-400">₹0 (3,000/mo)</td>
                      <td className="py-2.5 px-4 text-slate-400">Order receipts & dispatch updates</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: FACTORY & FABRIC SPECS */}
          {activeTab === 'factory' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Fabric Engineering Terms (From Page 3 of PDF Specification)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { term: 'GSM (Grams / m²)', desc: 'Fabric weight: Light (<200 GSM), Medium (200-270 GSM), Heavy (280+ GSM). Built directly into our search filters.' },
                    { term: 'Lea Count', desc: 'Flax/linen fineness metric (e.g. 60s Lea Belgian flax). High count = softer, more luxurious drape.' },
                    { term: 'Yarn Count (Ne/Nm)', desc: 'Thickness measurement (e.g., 20/1 Ne ring spun, 24s combed). Dictates yarn strength and density.' },
                    { term: 'SPI (Stitches Per Inch)', desc: 'Seam tightness (12-18 SPI). High SPI ensures seam tensile strength and clean finish.' },
                    { term: 'EPI / PPI', desc: 'Ends Per Inch (warp density) & Picks Per Inch (weft density) determining opacity and fabric structure.' },
                    { term: 'Warp vs Weft', desc: 'Warp = vertical supporting yarn (dimensional stability); Weft = horizontal filling (stretch & comfort).' },
                  ].map((f, i) => (
                    <div key={i} className="p-3 bg-slate-800/40 border border-slate-700/50 rounded-lg text-xs">
                      <strong className="text-emerald-400 block font-semibold mb-1">{f.term}</strong>
                      <span className="text-slate-300">{f.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Industrial Machinery & Floor Plan (From Pages 4 & 5)
                </h3>
                <div className="overflow-x-auto border border-slate-800 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                      <tr>
                        <th className="py-2 px-3">Machine / Operation</th>
                        <th className="py-2 px-3">Purpose in Factory</th>
                        <th className="py-2 px-3">Recommended Brands</th>
                        <th className="py-2 px-3">Est. Price (INR)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-300">
                      <tr>
                        <td className="py-2 px-3 font-semibold text-slate-100">DTG Digital Printer</td>
                        <td className="py-2 px-3">High-end digital graphics directly on 240-280 GSM cotton</td>
                        <td className="py-2 px-3 text-slate-400">Epson SureColor F2130 / Brother GTX Pro</td>
                        <td className="py-2 px-3 font-mono text-emerald-400">₹3.5L - ₹14.0L</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-semibold text-slate-100">Multi-Needle Embroidery</td>
                        <td className="py-2 px-3">Chest logos, sleeve art & hoodie embroidery</td>
                        <td className="py-2 px-3 text-slate-400">Fortever / Ricoma / Brother PR680W</td>
                        <td className="py-2 px-3 font-mono text-emerald-400">₹3.5L - ₹7.0L</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-semibold text-slate-100">Single Needle Lockstitch</td>
                        <td className="py-2 px-3">Primary workhorse for 90% of shirts & custom stitching</td>
                        <td className="py-2 px-3 text-slate-400">Jack F4 / Juki DDL-8100</td>
                        <td className="py-2 px-3 font-mono text-emerald-400">₹18.5k - ₹23k</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-semibold text-slate-100">Heavy-Duty Walking Foot</td>
                        <td className="py-2 px-3">Punching through 14.5oz raw denim & canvas</td>
                        <td className="py-2 px-3 text-slate-400">Jack H2 / Juki Heavy Series</td>
                        <td className="py-2 px-3 font-mono text-emerald-400">₹32k - ₹36k</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-semibold text-slate-100">5-Thread High-Speed Overlock</td>
                        <td className="py-2 px-3">Finish internal garment edges so threads do not fray</td>
                        <td className="py-2 px-3 text-slate-400">Jack E4 / Siruba 747</td>
                        <td className="py-2 px-3 font-mono text-emerald-400">₹26k - ₹32k</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LOCAL DEV & GIT */}
          {activeTab === 'git' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-2">Step 1: Test Locally (Express Backend + Vite Frontend)</h3>
                <div className="relative p-4 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-slate-300">
                  <button 
                    onClick={() => copyToClipboard('npm install\nnpm run dev', 'cmd1')}
                    className="absolute top-3 right-3 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] rounded text-slate-200"
                  >
                    {copiedCmd === 'cmd1' ? 'Copied!' : 'Copy'}
                  </button>
                  <p className="text-slate-500"># Start local full-stack server on port 3000</p>
                  <p className="text-emerald-400">npm install</p>
                  <p className="text-emerald-400">npm run dev</p>
                  <p className="text-slate-500 mt-2"># Server runs at http://localhost:3000 with live API and UI</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-2">Step 2: Test with Multi-Container Docker Compose</h3>
                <div className="relative p-4 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-slate-300">
                  <button 
                    onClick={() => copyToClipboard('docker compose up --build -d', 'cmd2')}
                    className="absolute top-3 right-3 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] rounded text-slate-200"
                  >
                    {copiedCmd === 'cmd2' ? 'Copied!' : 'Copy'}
                  </button>
                  <p className="text-slate-500"># Spins up PostgreSQL 16 + Meilisearch + ThreadCraft Backend</p>
                  <p className="text-emerald-400">docker compose up --build -d</p>
                  <p className="text-slate-500 mt-2"># Verify status of all services</p>
                  <p className="text-emerald-400">docker compose ps</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-2">Step 3: Push to GitHub Repository</h3>
                <div className="relative p-4 bg-slate-950 border border-slate-800 rounded-xl font-mono text-xs text-slate-300">
                  <button 
                    onClick={() => copyToClipboard('git init\ngit add .\ngit commit -m "feat: complete modular clothing e-commerce platform"\ngit branch -M main\ngit remote add origin https://github.com/your-username/threadcraft-ecommerce.git\ngit push -u origin main', 'cmd3')}
                    className="absolute top-3 right-3 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] rounded text-slate-200"
                  >
                    {copiedCmd === 'cmd3' ? 'Copied!' : 'Copy'}
                  </button>
                  <p className="text-slate-500"># Initialize and commit codebase</p>
                  <p className="text-emerald-400">git init</p>
                  <p className="text-emerald-400">git add .</p>
                  <p className="text-emerald-400">git commit -m "feat: complete modular clothing e-commerce platform"</p>
                  <p className="text-slate-500 mt-2"># Link your remote and push</p>
                  <p className="text-emerald-400">git branch -M main</p>
                  <p className="text-emerald-400">git remote add origin https://github.com/&lt;your-username&gt;/threadcraft-ecommerce.git</p>
                  <p className="text-emerald-400">git push -u origin main</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
          <div>Technical lead reference documentation prepared from attached PDF specifications.</div>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
