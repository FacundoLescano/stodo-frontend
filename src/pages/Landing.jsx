import { Link } from 'react-router-dom'
import { BookOpen, Sparkles, Clock, Brain, Zap, Shield, ChevronRight, Check } from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import LangToggle from '../components/LangToggle'
import { useLang } from '../context/LangContext'
import './Landing.css'

export default function Landing() {
  const { t } = useLang()

  return (
    <div className="landing">
      {/* Navbar */}
      <nav className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="landing-logo">
            <Sparkles size={24} />
            <span>Stodo</span>
          </Link>
          <div className="landing-nav-actions">
            <ThemeToggle compact />
            <LangToggle />
            <Link to="/login" className="nav-btn nav-btn-ghost">{t('signIn')}</Link>
            <Link to="/register" className="nav-btn nav-btn-primary">{t('getStarted')}</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-badge">
            <Zap size={14} />
            <span>{t('heroBadge')}</span>
          </div>
          <h1 className="hero-title">
            {t('heroTitle1')}
            <span className="hero-highlight">{t('heroTitle2')}</span>
          </h1>
          <p className="hero-subtitle">{t('heroSubtitle')}</p>
          <div className="hero-actions">
            <Link to="/register" className="hero-btn hero-btn-primary">
              {t('heroBtn')}
              <ChevronRight size={18} />
            </Link>
            <a href="#features" className="hero-btn hero-btn-secondary">
              {t('heroBtn2')}
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">10K+</span>
              <span className="hero-stat-label">{t('stat1')}</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">50+</span>
              <span className="hero-stat-label">{t('stat2')}</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-number">98%</span>
              <span className="hero-stat-label">{t('stat3')}</span>
            </div>
          </div>
        </div>

        {/* Hero visual */}
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-card-header">
              <BookOpen size={20} />
              <span>{t('heroCardTitle')}</span>
            </div>
            <div className="hero-card-parts">
              <div className="hero-part">
                <div className="hero-part-dot" />
                <div>
                  <strong>{t('heroP1Title')}</strong>
                  <p>{t('heroP1Desc')}</p>
                </div>
              </div>
              <div className="hero-part">
                <div className="hero-part-dot" />
                <div>
                  <strong>{t('heroP2Title')}</strong>
                  <p>{t('heroP2Desc')}</p>
                </div>
              </div>
              <div className="hero-part">
                <div className="hero-part-dot" />
                <div>
                  <strong>{t('heroP3Title')}</strong>
                  <p>{t('heroP3Desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <div className="section-container">
          <div className="section-header">
            <h2>{t('featuresTitle')}</h2>
            <p>{t('featuresSubtitle')}</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><Brain size={28} /></div>
              <h3>{t('feat1Title')}</h3>
              <p>{t('feat1Desc')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Zap size={28} /></div>
              <h3>{t('feat2Title')}</h3>
              <p>{t('feat2Desc')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><BookOpen size={28} /></div>
              <h3>{t('feat3Title')}</h3>
              <p>{t('feat3Desc')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Clock size={28} /></div>
              <h3>{t('feat4Title')}</h3>
              <p>{t('feat4Desc')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Shield size={28} /></div>
              <h3>{t('feat5Title')}</h3>
              <p>{t('feat5Desc')}</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><Sparkles size={28} /></div>
              <h3>{t('feat6Title')}</h3>
              <p>{t('feat6Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="how-it-works">
        <div className="section-container">
          <div className="section-header">
            <h2>{t('howTitle')}</h2>
            <p>{t('howSubtitle')}</p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>{t('step1Title')}</h3>
              <p>{t('step1Desc')}</p>
            </div>
            <div className="step-connector" />
            <div className="step">
              <div className="step-number">2</div>
              <h3>{t('step2Title')}</h3>
              <p>{t('step2Desc')}</p>
            </div>
            <div className="step-connector" />
            <div className="step">
              <div className="step-number">3</div>
              <h3>{t('step3Title')}</h3>
              <p>{t('step3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing" id="pricing">
        <div className="section-container">
          <div className="section-header">
            <h2>{t('pricingTitle')}</h2>
            <p>{t('pricingSubtitle')}</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="pricing-card-header">
                <h3>{t('free')}</h3>
                <div className="pricing-price">
                  <span className="pricing-amount">$0</span>
                  <span className="pricing-period">{t('perMonth')}</span>
                </div>
                <p className="pricing-desc">{t('freeDesc')}</p>
              </div>
              <ul className="pricing-features">
                <li><Check size={16} /> {t('free1')}</li>
                <li><Check size={16} /> {t('free2')}</li>
                <li><Check size={16} /> {t('free3')}</li>
                <li><Check size={16} /> {t('free4')}</li>
              </ul>
              <Link to="/register" className="pricing-btn pricing-btn-secondary">{t('getStarted')}</Link>
            </div>

            <div className="pricing-card pricing-card-featured">
              <div className="pricing-badge">{t('mostPopular')}</div>
              <div className="pricing-card-header">
                <h3>Pro</h3>
                <div className="pricing-price">
                  <span className="pricing-amount">$9</span>
                  <span className="pricing-period">{t('perMonth')}</span>
                </div>
                <p className="pricing-desc">{t('proDesc')}</p>
              </div>
              <ul className="pricing-features">
                <li><Check size={16} /> {t('pro1')}</li>
                <li><Check size={16} /> {t('pro2')}</li>
                <li><Check size={16} /> {t('pro3')}</li>
                <li><Check size={16} /> {t('pro4')}</li>
                <li><Check size={16} /> {t('pro5')}</li>
              </ul>
              <Link to="/register" className="pricing-btn pricing-btn-primary">{t('startTrial')}</Link>
            </div>

            <div className="pricing-card">
              <div className="pricing-card-header">
                <h3>Team</h3>
                <div className="pricing-price">
                  <span className="pricing-amount">$29</span>
                  <span className="pricing-period">{t('perMonth')}</span>
                </div>
                <p className="pricing-desc">{t('teamDesc')}</p>
              </div>
              <ul className="pricing-features">
                <li><Check size={16} /> {t('team1')}</li>
                <li><Check size={16} /> {t('team2')}</li>
                <li><Check size={16} /> {t('team3')}</li>
                <li><Check size={16} /> {t('team4')}</li>
                <li><Check size={16} /> {t('team5')}</li>
              </ul>
              <Link to="/register" className="pricing-btn pricing-btn-secondary">{t('contactSales')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-glow" />
        <div className="section-container">
          <div className="cta-content">
            <h2>{t('ctaTitle')}</h2>
            <p>{t('ctaSubtitle')}</p>
            <Link to="/register" className="hero-btn hero-btn-primary">
              {t('ctaBtn')}
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="section-container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="landing-logo">
                <Sparkles size={20} />
                <span>Stodo</span>
              </div>
              <p>{t('footerDesc')}</p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>{t('product')}</h4>
                <a href="#features">{t('features')}</a>
                <a href="#pricing">{t('pricing')}</a>
              </div>
              <div className="footer-col">
                <h4>{t('account')}</h4>
                <Link to="/login">{t('signIn')}</Link>
                <Link to="/register">{t('signUpLink')}</Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>{t('footerRights')}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
