import React from 'react';

const pricingTiers = [
  {
    id: 'student',
    name: 'Student',
    price: '0.10',
    period: '/hour',
    description: 'Perfect for learning and small projects',
    features: [
      'Up to 8GB VRAM GPUs',
      '10 hours/month included',
      'Standard priority queue',
      'Community support',
      'Basic analytics'
    ],
    highlighted: false
  },
  {
    id: 'developer',
    name: 'Developer',
    price: '0.25',
    period: '/hour',
    description: 'For serious builders and teams',
    features: [
      'Up to 24GB VRAM GPUs',
      'Unlimited usage',
      'High priority allocation',
      'Priority support',
      'Advanced analytics',
      'API access',
      'Custom environments'
    ],
    highlighted: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Dedicated infrastructure for production',
    features: [
      'Dedicated GPU clusters',
      'SLA guarantees',
      'White-glove support',
      'Custom integrations',
      'Volume discounts',
      'Private network',
      'Compliance certifications'
    ],
    highlighted: false
  }
];

export default function Pricing({ navigateTo }) {
  return (
    <div className="screen pricing-screen" data-testid="pricing-screen">
      <div className="container">
        <div className="breadcrumb" data-testid="breadcrumb">
          <span onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>Home</span>
          <span> / </span>
          <span>Pricing</span>
        </div>

        <h1 className="screen-title" data-testid="pricing-title">Transparent Pricing</h1>
        <p className="screen-subtitle" data-testid="pricing-subtitle">
          Pay only for what you use. No hidden fees, no surprises.
        </p>

        <div className="pricing-grid" data-testid="pricing-grid">
          {pricingTiers.map((tier) => (
            <div 
              key={tier.id} 
              className={`pricing-card ${tier.highlighted ? 'highlighted' : ''}`}
              data-testid={`pricing-card-${tier.id}`}
            >
              {tier.highlighted && (
                <div className="pricing-badge" data-testid="popular-badge">Most Popular</div>
              )}
              
              <div className="pricing-header">
                <h3 className="pricing-name" data-testid={`pricing-name-${tier.id}`}>{tier.name}</h3>
                <div className="pricing-price">
                  <span className="price-amount" data-testid={`pricing-price-${tier.id}`}>
                    {tier.price !== 'Custom' ? `$${tier.price}` : tier.price}
                  </span>
                  {tier.period && <span className="price-period">{tier.period}</span>}
                </div>
                <p className="pricing-description" data-testid={`pricing-desc-${tier.id}`}>
                  {tier.description}
                </p>
              </div>

              <div className="pricing-features">
                {tier.features.map((feature, index) => (
                  <div key={index} className="pricing-feature" data-testid={`feature-${tier.id}-${index}`}>
                    <span className="feature-check">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                className={tier.highlighted ? 'primary-button' : 'secondary-button'}
                data-testid={`pricing-cta-${tier.id}`}
                onClick={() => navigateTo('marketplace')}
                style={{width: '100%'}}
              >
                {tier.id === 'enterprise' ? 'Contact Sales' : 'Get Started →'}
              </button>
            </div>
          ))}
        </div>

        <div className="pricing-faq" data-testid="pricing-faq">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item" data-testid="faq-1">
              <h4>How is billing calculated?</h4>
              <p>You're billed per second of GPU usage. Jobs are metered from allocation to completion, with transparent cost tracking in real-time.</p>
            </div>
            <div className="faq-item" data-testid="faq-2">
              <h4>Can I switch tiers?</h4>
              <p>Absolutely. Access any GPU tier instantly. Pricing adjusts automatically based on the hardware you select.</p>
            </div>
            <div className="faq-item" data-testid="faq-3">
              <h4>What about data security?</h4>
              <p>All jobs run in isolated environments. Your code and data are encrypted in transit and at rest, with automatic cleanup after execution.</p>
            </div>
            <div className="faq-item" data-testid="faq-4">
              <h4>Is there a free tier?</h4>
              <p>New users get $5 in credits to test the platform. Student tier offers the most affordable rates for ongoing projects.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
