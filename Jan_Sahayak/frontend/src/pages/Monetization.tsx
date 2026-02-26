import { Wallet, Briefcase, Mail, ArrowRight, ExternalLink } from 'lucide-react';
import './Monetization.css';

export default function Monetization() {
  return (
    <div className="monetize-container">
      <header className="page-header">
        <h1 className="page-title">Creator Hub</h1>
        <p className="body-medium text-muted">Earn with a small following.</p>
      </header>

      <div className="finance-dashboard">
        <div className="balance-card">
          <div className="balance-header">
            <span className="body-medium">Estimated Earnings</span>
            <Wallet size={18} />
          </div>
          <div className="balance-amount">₹ 12,450</div>
          <div className="balance-footer">
            <span className="badge-light body-small">+₹ 2,100 this week</span>
            <button className="withdraw-btn body-small">Withdraw <ArrowRight size={12} /></button>
          </div>
        </div>

        <div className="opportunities-section">
          <div className="section-title">
            <Briefcase size={18} className="text-primary" />
            <h3 className="title-large">UPI-Integrated Deals</h3>
          </div>
          
          <div className="deals-list">
            <div className="deal-card">
              <div className="deal-info">
                <h4 className="title-medium">Swiggy Regional Outreach</h4>
                <p className="body-small text-muted">Food niche • 2 Posts</p>
              </div>
              <div className="deal-actions">
                <span className="payout title-medium text-success">₹ 4,000</span>
                <button className="apply-btn"><ExternalLink size={16} /></button>
              </div>
            </div>

            <div className="deal-card">
              <div className="deal-info">
                <h4 className="title-medium">Local Tech Store Promo</h4>
                <p className="body-small text-muted">Tech • 1 Reel, 1 Story</p>
              </div>
              <div className="deal-actions">
                <span className="payout title-medium text-success">₹ 1,500</span>
                <button className="apply-btn"><ExternalLink size={16} /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="pitch-generator">
          <div className="pitch-header">
            <Mail size={20} className="text-primary" />
            <div style={{ marginLeft: 'var(--space-12)' }}>
              <h3 className="title-medium">Smart Brand Pitch</h3>
              <p className="body-small text-muted">AI-crafted proposals for local stores</p>
            </div>
          </div>
          
          <div className="pitch-form">
            <input type="text" className="brand-input body-medium" placeholder="E.g., Ramesh Electronics Hub" />
            <button className="generate-pitch-btn">
              Generate Pitch Template
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
