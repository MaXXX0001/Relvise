import { useState } from 'react';

const plans = [
  {
    id: 1,
    name: 'Basic',
    price: 29,
    features: [
      '10 consultation hours',
      'Basic market analysis',
      'Email support',
      'Basic reporting',
    ],
    is_featured: false,
  },
  {
    id: 2,
    name: 'Standard',
    price: 59,
    features: [
      '25 consultation hours',
      'Extended analysis',
      'Priority support',
      'Detailed reporting',
      'Quarterly reviews',
    ],
    is_featured: true,
  },
  {
    id: 3,
    name: 'Premium',
    price: 99,
    features: [
      'Unlimited consultation hours',
      'Comprehensive solutions',
      '24/7 phone support',
      'Custom reports',
      'Monthly reviews',
      'Strategic planning',
    ],
    is_featured: false,
  },
];

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  return (
    <main>
      {/* Intro */}
      <section className="page__intro intro">
        <div className="conteiner">
          <div className="intro__inner_pricing">
            <div className="intro__text intro-text">
              <div className="intro-text__title anim-item anim-no-hide">Our Pricing Plans</div>
              <div className="intro-text__suptitle anim-item anim-no-hide">Choose the perfect plan for your business needs and budget</div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="page__pricing pricing">
        <div className="conteiner">
          {/* Billing toggle */}
          <div className="billing-toggle">
            <button
              className={`billing-toggle__btn${billingPeriod === 'monthly' ? ' billing-toggle__btn--active' : ''}`}
              onClick={() => setBillingPeriod('monthly')}
            >
              Monthly
            </button>
            <button
              className={`billing-toggle__btn${billingPeriod === 'yearly' ? ' billing-toggle__btn--active' : ''}`}
              onClick={() => setBillingPeriod('yearly')}
            >
              Yearly
              <span className="billing-toggle__badge">Save 20%</span>
            </button>
          </div>

          <div className="pricing__inner">
            {plans.map(plan => {
              const displayPrice = billingPeriod === 'yearly'
                ? Math.round(plan.price * 0.8)
                : plan.price;
              return (
                <div key={plan.id} className={`pricing__item${plan.is_featured ? ' pricing__item_featured' : ''}`}>
                  <div className="pricing__header">
                    <h3 className="pricing__title">{plan.name}</h3>
                    <div className="pricing__price">
                      <span className="pricing__price-amount">${displayPrice}</span>
                      <span>/month</span>
                    </div>
                    {billingPeriod === 'yearly' && plan.is_featured && (
                      <div className="pricing__save-badge">Best value!</div>
                    )}
                  </div>
                  <div className="pricing__content">
                    <ul className="pricing__features">
                      {plan.features.map((f, i) => (
                        <li key={i} className="pricing__feature">{f}</li>
                      ))}
                    </ul>
                    <button className="pricing__button">Get Started</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
