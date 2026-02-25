import { Wallet, Briefcase, Mail, ArrowRight, ExternalLink } from 'lucide-react';
import './Monetization.css';

export default function Monetization() {
  return (
    <div className="monetize-container">
      <header className="page-header glass-panel">
        <h1 className="headline-medium">Creator Hub</h1>
        <p className="body-medium text-muted">Earn with a small following</p>
      </header>

      <div className="finance-dashboard">
        <div className="balance-card bg-primary">
          <div className="balance-header">
            <span className="body-medium">Estimated Earnings</span>
            <Wallet size={20} />
          </div>
          <h2 className="display-medium mt-8">₹ 12,450</h2>
          <div className="balance-footer mt-16">
            <span className="badge-light body-small">+₹ 2,100 this week</span>
            <button className="withdraw-btn body-small font-semibold">Withdraw <ArrowRight size={14} className="ml-1" /></button>
          </div>
        </div>

        <div className="opportunities-section mt-24">
          <div className="section-title">
            <Briefcase size={20} className="text-primary" />
            <h3 className="title-large">UPI-Integrated Deals</h3>
          </div>
          
          <div className="deals-list">
            <div className="deal-card glass-panel-elevated">
              <div className="deal-info">
                <h4 className="title-medium">Swiggy Regional Outreach</h4>
                <p className="body-small text-muted">Food niche • 2 Posts Required</p>
              </div>
              <div className="deal-actions">
                <span className="payout title-medium text-success">₹ 4,000</span>
                <button className="apply-btn text-primary"><ExternalLink size={20} /></button>
              </div>
            </div>

            <div className="deal-card glass-panel-elevated">
              <div className="deal-info">
                <h4 className="title-medium">Local Tech Store Promo</h4>
                <p className="body-small text-muted">Tech niche • 1 Reel, 1 Story</p>
              </div>
              <div className="deal-actions">
                <span className="payout title-medium text-success">₹ 1,500</span>
                <button className="apply-btn text-primary"><ExternalLink size={20} /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="pitch-generator mt-24 glass-panel-elevated">
          <div className="pitch-header">
            <Mail size={24} className="text-primary" />
            <div className="ml-12">
              <h3 className="title-medium">Smart Brand Pitch</h3>
              <p className="body-small text-muted">AI-crafted proposals for local stores</p>
            </div>
          </div>
          
          <div className="pitch-form mt-16">
            <input type="text" className="brand-input body-large" placeholder="E.g., Ramesh Electronics Hub" />
            <button className="generate-pitch-btn bg-primary text-on-primary">
              Generate Pitch Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
