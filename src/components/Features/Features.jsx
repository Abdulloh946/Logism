import React from 'react';
import './Features.css';

// Katta 3D rasmlar:
import subscriptionIndexImg from '../../assets/1.png';
import metricsImg from '../../assets/2.png';

// Pastdagi 3 ta kichik 3D ikonka:
import benchmarksIcon from '../../assets/11.png';
import pricingAuditIcon from '../../assets/22.png';
import retentionAuditIcon from '../../assets/33.png';

const Features = () => {
  return (
    <section className="features" id="features">
      <div className="features-container">
        {/* 1-blok: Rasm chapda, matn o'ngda */}
        <div className="feature-row">
          <div className="feature-media">
            <img
              src={subscriptionIndexImg}
              alt="Subscription index illustration"
              className="feature-img-lg"
            />
          </div>

          <div className="feature-content">
            <h2 className="feature-heading">Subscription index</h2>
            <p className="feature-text">
              A daily dataset to keep you up to date on subscription market trends
              and what&apos;s happening in your vertical.
            </p>
            <a href="#learn-more-index" className="feature-link">
              Learn more
            </a>
          </div>
        </div>

        {/* 2-blok: Matn chapda, rasm o'ngda */}
        <div className="feature-row feature-row-reverse">
          <div className="feature-content">
            <h2 className="feature-heading">In-depth metrics</h2>
            <p className="feature-text">
              Accurate, real-time reporting at your fingertips. Getting data has
              never been easier.
            </p>
            <a href="#learn-more-metrics" className="feature-link">
              Learn more
            </a>
          </div>

          <div className="feature-media">
            <img
              src={metricsImg}
              alt="In-depth metrics illustration"
              className="feature-img-lg"
            />
          </div>
        </div>

        {/* 3-blok: Pastdagi 3 ta kartochka */}
        <div className="feature-cards">
          <div className="feature-card">
            <img
              src={benchmarksIcon}
              alt="Benchmarks icon"
              className="feature-card-icon"
            />
            <h3 className="feature-card-title">Benchmarks</h3>
            <p className="feature-card-text">
              See how you stack up against comparable companies in similar stages.
            </p>
          </div>

          <div className="feature-card">
            <img
              src={pricingAuditIcon}
              alt="Pricing Audit icon"
              className="feature-card-icon"
            />
            <h3 className="feature-card-title">Pricing Audit</h3>
            <p className="feature-card-text">
              Benchmark the health of your monetization and pricing strategy.
            </p>
          </div>

          <div className="feature-card">
            <img
              src={retentionAuditIcon}
              alt="Retention Audit icon"
              className="feature-card-icon"
            />
            <h3 className="feature-card-title">Retention Audit</h3>
            <p className="feature-card-text">
              Audit where revenue leakage exists and where you can increase
              retention.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;