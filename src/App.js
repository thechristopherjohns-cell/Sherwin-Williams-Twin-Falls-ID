import React, { useState } from 'react';
import { 
  Building, ShieldCheck, Briefcase, Landmark, User, FileText, 
  ChevronRight, DollarSign, Activity, CheckCircle, AlertCircle, FileLock2 
} from 'lucide-react';

const portfolioData = [
  { tenant: 'Goodwill', location: 'Marinette, WI', noi: '$217,375', expiration: 'March 31, 2028', notes: 'Anchor Asset, Double Net (NN).' },
  { tenant: 'Advance Auto', location: 'Saginaw, MI', noi: '$98,700', expiration: 'Feb. 28, 2028', notes: 'Corporate Guarantee, Strong renewal history.' },
  { tenant: 'Dollar General', location: 'Damascus, AR', noi: '$75,636', expiration: 'August 31, 2034', notes: 'Absolute NNN, 9-year firm term remaining.' },
  { tenant: 'Phillips 66', location: 'Sapulpa, OK', noi: '$72,000', expiration: 'January 1, 2038', notes: 'Essential business, Tenant pays utilities/taxes.' }
];

const liquidityEvents = [
  {
    id: 1,
    title: 'Dollar General Disposition (AR)',
    amount: '~$905,000+',
    timeline: '10-24 Days',
    details: 'Asset generating $75,636 NOI on absolute NNN lease. Currently under redlined PSA at $905k with severe contingencies removed (14-day DD, 10-day close post-estoppel). Backup offer in hand at $945k. Capital alone covers the entire $500k bridge facility.'
  },
  {
    id: 2,
    title: 'Film Capital: "Maserati: The Brothers"',
    amount: 'Multiple Tranches',
    timeline: '30-60 Days',
    details: 'Late-stage due diligence with Australian UHNW investors (Faith & Tony G. Guoga) for post-production finishing funds. Over-collateralized by €3,000,000 in Italian sovereign tax credits and $6,000,000+ in international Minimum Guarantee presales.'
  },
  {
    id: 3,
    title: 'International Real Estate Settlements',
    amount: 'TBD',
    timeline: 'Immediate (March 2026)',
    details: 'Significant equity in Albany Creek townhouse development via VentureCrowd (Sydney, AU). Seven lots successfully settled; six additional lots in final plan sealing/titling phase with liquidity release expected this month.'
  },
  {
    id: 4,
    title: 'Dallas Residential Disposition',
    amount: '~$350,000+',
    timeline: '30-90 Days',
    details: 'Free-and-clear new residential build at 3127 Gulden Lane, Dallas. Appraised at $900k. Actively fielding cash offers between $325k - $400k for an unencumbered equity extraction.'
  },
  {
    id: 5,
    title: 'Promissory Note Settlement (LA)',
    amount: '$500,000 - $650,000',
    timeline: '30 Days - 24 Months',
    details: 'Outstanding legacy debt owed by a Los Angeles broker-dealer. Currently in active settlement negotiations with written counter-proposals under review. Actionable mid-six-figure receivable.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('summary');
  const [expandedEvent, setExpandedEvent] = useState(1);

  const NavItem = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
        activeTab === id 
          ? 'bg-blue-600 text-white shadow-md' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium text-sm">{label}</span>
    </button>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-800 border-b pb-4">Executive Overview</h2>
            <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed">
              <p className="text-lg">
                This comprehensive underwriting analysis evaluates a <strong>$500,000 hard money bridge loan</strong> structured over a 60-day term (with a 30-day extension option). 
              </p>
              <p>
                Rather than relying on traditional real estate encumbrances, the proposed loan is secured by a <strong>100% membership interest pledge</strong> in a clean, single-purpose entity (SPE) expressly created to hold the commercial real estate asset at 1936 Kimberly Road, Twin Falls, Idaho (tenanted by Sherwin-Williams). An existing 20% minority stake is being bought out to ensure 100% unified control prior to closing.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mt-6">
                <h3 className="text-lg font-bold text-blue-900 mb-2 flex items-center">
                  <ShieldCheck className="mr-2" size={20} /> Over-Collateralized Risk Profile
                </h3>
                <p className="text-blue-800 m-0">
                  Repayment is insulated by a globally unblemished sponsor (783 FICO, zero debt) generating $463,711 in annual NOI, backed by five highly probable liquidity events maturing within a 30- to 90-day horizon, guaranteeing redundant avenues for principal recovery.
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'collateral':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-800 border-b pb-4">Primary Collateral: 1936 Kimberly Road</h2>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <img
                src={process.env.PUBLIC_URL + '/images/property.jpg'}
                alt="1936 Kimberly Road, Twin Falls, ID – Sherwin-Williams"
                className="w-full object-cover max-h-80"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center mb-4">
                  <Building className="text-blue-600 mr-3" size={24} />
                  <h3 className="text-xl font-bold text-slate-800">Asset Valuation</h3>
                </div>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start"><CheckCircle size={16} className="text-green-500 mt-1 mr-2 shrink-0"/> 4,400 sq ft standalone retail on 0.46 acres.</li>
                  <li className="flex items-start"><CheckCircle size={16} className="text-green-500 mt-1 mr-2 shrink-0"/> Continuous paint/coatings location since 1971.</li>
                  <li className="flex items-start"><CheckCircle size={16} className="text-green-500 mt-1 mr-2 shrink-0"/> Current NN Lease: $39,600 annual NOI.</li>
                  <li className="flex items-start"><CheckCircle size={16} className="text-green-500 mt-1 mr-2 shrink-0"/> Conservative Valuation: ~$600,000.</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center mb-4">
                  <Briefcase className="text-blue-600 mr-3" size={24} />
                  <h3 className="text-xl font-bold text-slate-800">Tenant Profile: Sherwin-Williams</h3>
                </div>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start"><CheckCircle size={16} className="text-green-500 mt-1 mr-2 shrink-0"/> Elite Credit: S&P BBB / Moody's Baa3.</li>
                  <li className="flex items-start"><CheckCircle size={16} className="text-green-500 mt-1 mr-2 shrink-0"/> Consolidated net sales &gt; $23 Billion.</li>
                  <li className="flex items-start"><CheckCircle size={16} className="text-green-500 mt-1 mr-2 shrink-0"/> E-commerce resistant; 63% U.S. volume is "Pro" market requiring high-touch retail hubs.</li>
                </ul>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mt-6">
              <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center">
                <FileLock2 className="mr-2 text-slate-600" size={20} /> "Approved Developer" Value-Add
              </h3>
              <p className="text-slate-600">
                Sponsor holds official "Approved Developer" status with Sherwin-Williams corporate. Pending expansion (3,000 sq ft addition, $200k TI) unlocks a new 10-year firm term lease escalating base rent to $60,000 annually. Corporate readiness is verified via drafted sketches and budget allocations.
              </p>
            </div>
          </div>
        );

      case 'legal':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-800 border-b pb-4">Legal Mechanics & Security Structure</h2>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-3 text-blue-800">UCC-9 LLC Pledge vs. Real Estate Liens</h3>
                <p className="text-slate-600 mb-4">
                  Traditional mortgages require protracted judicial foreclosures spanning months to years. This facility utilizes an <strong>Article 9 Uniform Commercial Code (UCC-9) equity pledge</strong> of a clean, Single-Purpose Entity (SPE).
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-slate-50 p-4 rounded border border-slate-100">
                    <h4 className="font-bold text-slate-700 mb-2">Execution Velocity</h4>
                    <p className="text-sm text-slate-600">Bypasses judicial systems. Allows strict foreclosure or private sale of LLC interests in 10-90 days.</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded border border-slate-100">
                    <h4 className="font-bold text-slate-700 mb-2">SPE Insulation</h4>
                    <p className="text-sm text-slate-600">Entity has zero legacy debt, no payroll, no lawsuits. A 20% minority buyout guarantees 100% control at closing.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-3">Enforceability of "Pending Terms"</h3>
                <ul className="space-y-4 text-slate-600">
                  <li><strong>Implied Covenant of Good Faith:</strong> Signed LOIs restrict arbitrary abandonment and enforce exclusive negotiation periods.</li>
                  <li><strong>Incorporation by Reference:</strong> Attaching the pending lease extension to the formal PSA mandates finalization as a condition precedent to closing, mitigating unstabilized asset acquisition risks.</li>
                  <li><strong>Promissory Estoppel:</strong> Tenant's authorized preparations (architectural drafting, budget allocation) legally solidify reliance on the impending lease terms.</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'borrower':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-800 border-b pb-4">Sponsor Profile & Global Cash Flow</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User size={24} />
                </div>
                <div className="text-3xl font-bold text-slate-800">783</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Amex Verified FICO</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <AlertCircle size={24} />
                </div>
                <div className="text-3xl font-bold text-slate-800">Zero</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Personal & Corp Debt</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Landmark size={24} />
                </div>
                <div className="text-3xl font-bold text-slate-800">Flawless</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wide">Repayment History</div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                <h3 className="font-bold text-slate-800 text-lg">Stabilized Commercial Portfolio</h3>
                <span className="bg-blue-100 text-blue-800 py-1 px-3 rounded-full text-sm font-bold">Total NOI: $463,711</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-600 font-medium">
                    <tr>
                      <th className="px-6 py-3">Tenant</th>
                      <th className="px-6 py-3">Location</th>
                      <th className="px-6 py-3">Annual NOI</th>
                      <th className="px-6 py-3">Lease Exp.</th>
                      <th className="px-6 py-3">Operational Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {portfolioData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-800">{row.tenant}</td>
                        <td className="px-6 py-4 text-slate-600">{row.location}</td>
                        <td className="px-6 py-4 font-bold text-green-600">{row.noi}</td>
                        <td className="px-6 py-4 text-slate-600">{row.expiration}</td>
                        <td className="px-6 py-4 text-slate-500 text-xs">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-blue-900 text-white p-6 rounded-xl mt-6 shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
                <ShieldCheck size={180} />
              </div>
              <h3 className="text-xl font-bold mb-2 flex items-center z-10 relative">
                <FileLock2 className="mr-2" size={20} /> Irrevocable Rent Reassignment Failsafe
              </h3>
              <p className="text-blue-100 z-10 relative max-w-3xl leading-relaxed">
                As an ultimate failsafe, the borrower possesses the capacity to issue an irrevocable rent reassignment on the unencumbered Marinette, WI Goodwill property. This redirects exactly <strong>$18,114.58 per month</strong> directly to the lender, guaranteeing total principal recovery entirely independent of the primary collateral.
              </p>
            </div>
          </div>
        );

      case 'liquidity':
        return (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-slate-800 border-b pb-4">Imminent Liquidity Events (30-90 Days)</h2>
            <p className="text-slate-600">
              The $500,000 bridge loan functions as a timing mechanism to traverse the chronological gap between the present day and the maturation of these five massive capital events.
            </p>
            
            <div className="space-y-4 mt-6">
              {liquidityEvents.map((event) => (
                <div 
                  key={event.id} 
                  className={`border rounded-xl overflow-hidden transition-all duration-200 ${expandedEvent === event.id ? 'border-blue-500 shadow-md' : 'border-slate-200 hover:border-blue-300 bg-white'}`}
                >
                  <button 
                    onClick={() => setExpandedEvent(event.id === expandedEvent ? null : event.id)}
                    className={`w-full text-left px-6 py-4 flex items-center justify-between ${expandedEvent === event.id ? 'bg-blue-50' : ''}`}
                  >
                    <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 font-bold ${expandedEvent === event.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {event.id}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-800 text-lg">{event.title}</h3>
                        <p className="text-sm text-slate-500 mt-1">Expected Timeline: <span className="font-medium text-slate-700">{event.timeline}</span></p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="font-bold text-green-600 mr-4">{event.amount}</span>
                      <ChevronRight 
                        size={20} 
                        className={`text-slate-400 transition-transform duration-200 ${expandedEvent === event.id ? 'rotate-90' : ''}`} 
                      />
                    </div>
                  </button>
                  
                  {expandedEvent === event.id && (
                    <div className="px-6 py-4 bg-white border-t border-slate-100 text-slate-600 leading-relaxed">
                      {event.details}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <div className="w-72 bg-slate-900 text-white flex flex-col h-full shadow-2xl z-10">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold leading-tight tracking-wide text-blue-400">
            STRATEGIC DEAL<br />
            <span className="text-white">ANALYSIS</span>
          </h1>
          <p className="text-xs text-slate-400 mt-2 uppercase tracking-wider">Underwriting Report</p>
        </div>
        
        <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <NavItem id="summary" icon={Activity} label="Executive Summary" />
          <NavItem id="collateral" icon={Building} label="Primary Collateral" />
          <NavItem id="legal" icon={FileText} label="Legal & Security Structure" />
          <NavItem id="borrower" icon={User} label="Sponsor Profile" />
          <NavItem id="liquidity" icon={DollarSign} label="Liquidity Events" />
        </div>
        
        <div className="p-6 border-t border-slate-800 text-xs text-slate-500">
          Prepared for Senior Debt Facility<br />
          Generated March 2026
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header Stats */}
        <div className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between shadow-sm z-0">
          <div>
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Target Asset</h2>
            <p className="text-lg font-bold text-slate-800">1936 Kimberly Road, Twin Falls, ID</p>
          </div>
          <div className="flex space-x-6">
            <div className="bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
              <span className="text-xs text-slate-500 uppercase font-bold block">Facility Request</span>
              <span className="text-xl font-bold text-slate-800">$500,000</span>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
              <span className="text-xs text-slate-500 uppercase font-bold block">Term</span>
              <span className="text-xl font-bold text-slate-800">60 Days</span>
            </div>
            <div className="bg-green-50 px-4 py-2 rounded-lg border border-green-200">
              <span className="text-xs text-green-700 uppercase font-bold block">Security</span>
              <span className="text-xl font-bold text-green-700">100% UCC-9</span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}} />
    </div>
  );
}