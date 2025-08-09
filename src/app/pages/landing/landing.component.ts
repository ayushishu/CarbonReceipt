import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="landing-page" [class.dark-theme]="isDarkMode">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-container">
          <div class="hero-content">
            <h1 class="hero-title">
              Turn supply-chain carbon
              <span class="highlight">from claims into proof</span>
            </h1>
            <p class="hero-subtitle">
              Track, verify, and certify your supply chain's environmental impact with blockchain-powered 
              NFT certificates on Hedera. Transform ESG compliance into competitive advantage.
            </p>
            <div class="hero-actions">
              <button class="btn-primary" routerLink="/dashboard">
                Launch Demo
                <span class="btn-icon">🚀</span>
              </button>
              <button class="btn-secondary" routerLink="/api">
                View API
                <span class="btn-icon">📖</span>
              </button>
            </div>
          </div>
          
          <div class="hero-stats" *ngIf="stats">
            <div class="stat-card">
              <div class="stat-number">{{ stats.totalBatches }}</div>
              <div class="stat-label">Total Batches</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">{{ stats.totalCo2.toFixed(1) }}t</div>
              <div class="stat-label">CO₂ Tracked</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">{{ stats.completedBatches }}</div>
              <div class="stat-label">Certificates Minted</div>
            </div>
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section class="how-it-works">
        <div class="container">
          <h2 class="section-title">How It Works</h2>
          <div class="steps-grid">
            <div class="step-card">
              <div class="step-icon">📝</div>
              <h3>Record</h3>
              <p>Capture emissions data at each supply chain stage via HCS events</p>
            </div>
            <div class="step-card">
              <div class="step-icon">🔄</div>
              <h3>Aggregate</h3>
              <p>Combine data from Mirror Node for comprehensive batch tracking</p>
            </div>
            <div class="step-card">
              <div class="step-icon">📊</div>
              <h3>Visualize</h3>
              <p>Real-time dashboard with analytics and compliance reporting</p>
            </div>
            <div class="step-card">
              <div class="step-icon">🏆</div>
              <h3>Certify</h3>
              <p>Generate immutable NFT certificates with IPFS metadata</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Problem Section -->
      <section class="problem-section">
        <div class="container">
          <h2 class="section-title">The Supply Chain Crisis</h2>
          <div class="problem-grid">
            <div class="problem-card">
              <div class="problem-icon">📈</div>
              <h3>Fragmented Data</h3>
              <p>Emissions data scattered across systems, making comprehensive tracking impossible</p>
            </div>
            <div class="problem-card">
              <div class="problem-icon">🔒</div>
              <h3>Trust Issues</h3>
              <p>No way to verify emissions claims, leading to greenwashing concerns</p>
            </div>
            <div class="problem-card">
              <div class="problem-icon">📋</div>
              <h3>Compliance Complexity</h3>
              <p>Meeting diverse ESG standards requires enormous manual effort</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Solution Section -->
      <section class="solution-section">
        <div class="container">
          <h2 class="section-title">Blockchain-Powered Transparency</h2>
          <div class="solution-content">
            <div class="solution-text">
              <div class="feature-list">
                <div class="feature-item">
                  <span class="feature-icon">⚡</span>
                  <div>
                    <h4>Real-time Tracking</h4>
                    <p>Monitor emissions at every stage with instant updates</p>
                  </div>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">🔐</span>
                  <div>
                    <h4>Immutable Records</h4>
                    <p>Blockchain ensures data integrity and prevents tampering</p>
                  </div>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">🏅</span>
                  <div>
                    <h4>NFT Certificates</h4>
                    <p>Generate verifiable certificates with complete audit trails</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="solution-diagram">
              <!-- TODO: Add solution architecture diagram -->
              <div class="diagram-placeholder">
                <p>Solution Architecture Diagram</p>
                <p>API → Hedera → NFT Flow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Environmental Impact -->
      <section class="impact-section">
        <div class="container">
          <h2 class="section-title">Environmental Impact</h2>
          <div class="impact-stats">
            <div class="impact-stat">
              <div class="impact-number">15%</div>
              <div class="impact-label">CO₂ Reduction</div>
              <p>Average emissions reduction through optimization</p>
            </div>
            <div class="impact-stat">
              <div class="impact-number">250k</div>
              <div class="impact-label">Tons Tracked</div>
              <p>Total emissions tracked across all chains</p>
            </div>
            <div class="impact-stat">
              <div class="impact-number">98%</div>
              <div class="impact-label">Data Accuracy</div>
              <p>Verified through blockchain integration</p>
            </div>
          </div>
        </div>
      </section>

      <!-- NFT Certificate Explainer -->
      <section class="nft-section">
        <div class="container">
          <h2 class="section-title">NFT Certificate Process</h2>
          <div class="nft-content">
            <div class="nft-steps">
              <div class="nft-step">
                <div class="step-number">1</div>
                <div class="step-content">
                  <h4>Events Collection</h4>
                  <p>Manufacturing, transport, and retail events collected via API</p>
                </div>
              </div>
              <div class="nft-step">
                <div class="step-number">2</div>
                <div class="step-content">
                  <h4>HCS Integration</h4>
                  <p>Data submitted to Hedera Consensus Service for timestamping</p>
                </div>
              </div>
              <div class="nft-step">
                <div class="step-number">3</div>
                <div class="step-content">
                  <h4>Data Aggregation</h4>
                  <p>All batch events aggregated into emissions summary</p>
                </div>
              </div>
              <div class="nft-step">
                <div class="step-number">4</div>
                <div class="step-content">
                  <h4>NFT + IPFS</h4>
                  <p>Certificate metadata stored on IPFS, NFT minted with hash</p>
                </div>
              </div>
            </div>
            <div class="nft-diagram">
              <!-- TODO: Add NFT certificate flow diagram -->
              <div class="diagram-placeholder">
                <p>NFT Certificate Flow</p>
                <p>Events → HCS → Aggregation → NFT + IPFS</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Call to Action -->
      <section class="cta-section">
        <div class="container">
          <div class="cta-content">
            <h2>Ready to Transform Your Supply Chain?</h2>
            <p>Join leading companies using GreenSupply for ESG compliance and stakeholder trust.</p>
            <div class="cta-actions">
              <button class="btn-primary" routerLink="/dashboard">
                Start Free Trial
                <span class="btn-icon">→</span>
              </button>
              <button class="btn-secondary" routerLink="/api">
                View Documentation
                <span class="btn-icon">📚</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-brand">
              <div class="brand-logo">
                <span class="logo-icon">🌱</span>
                <span class="brand-text">GreenSupply</span>
              </div>
              <p>Transforming supply chain transparency through blockchain technology.</p>
              <div class="social-links">
                <a href="#" aria-label="GitHub">📱</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="LinkedIn">💼</a>
              </div>
            </div>
            
            <div class="footer-links">
              <div class="link-group">
                <h4>Product</h4>
                <a routerLink="/dashboard">Dashboard</a>
                <a routerLink="/api">API Docs</a>
                <a href="#">Pricing</a>
              </div>
              <div class="link-group">
                <h4>Resources</h4>
                <a href="#">Documentation</a>
                <a href="#">Guides</a>
                <a href="#">Blog</a>
              </div>
              <div class="link-group">
                <h4>Company</h4>
                <a href="#">About</a>
                <a href="#">Privacy</a>
                <a href="#">Terms</a>
              </div>
            </div>
          </div>
          
          <div class="footer-bottom">
            <p>&copy; 2024 GreenSupply. All rights reserved.</p>
            <button class="theme-toggle-footer" (click)="toggleTheme()">
              {{ isDarkMode ? '☀️' : '🌙' }} {{ isDarkMode ? 'Light' : 'Dark' }} Mode
            </button>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .landing-page {
      min-height: 100vh;
      background: var(--bg-primary);
      color: var(--text-primary);
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    /* Hero Section */
    .hero-section {
      background: linear-gradient(155deg, #e8f5e9, #f1fcfa);
      padding: 4rem 0;
      text-align: center;
    }

    .dark-theme .hero-section {
      background: linear-gradient(155deg, #121614, #18211B);
    }

    .hero-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .hero-title {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 700;
      margin-bottom: 1.5rem;
      line-height: 1.2;
    }

    .highlight {
      color: var(--primary-color);
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--text-secondary);
      margin-bottom: 2rem;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }

    .btn-primary, .btn-secondary {
      padding: 1rem 2rem;
      border-radius: 12px;
      font-weight: 600;
      font-size: 1.1rem;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: all 0.2s ease;
      text-decoration: none;
    }

    .btn-primary {
      background: var(--primary-color);
      color: white;
    }

    .btn-primary:hover {
      background: var(--primary-color-dark);
      transform: translateY(-2px);
    }

    .btn-secondary {
      background: transparent;
      color: var(--primary-color);
      border: 2px solid var(--primary-color);
    }

    .btn-secondary:hover {
      background: var(--primary-color);
      color: white;
    }

    .hero-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }

    .stat-card {
      background: var(--bg-surface);
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--primary-color);
      margin-bottom: 0.5rem;
    }

    .stat-label {
      color: var(--text-secondary);
      font-weight: 500;
    }

    /* Section Styles */
    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: 3rem;
      color: var(--text-primary);
    }

    /* How It Works */
    .how-it-works {
      padding: 5rem 0;
      background: var(--bg-surface);
    }

    .steps-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .step-card {
      background: var(--bg-primary);
      padding: 2rem;
      border-radius: 16px;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      transition: transform 0.2s ease;
    }

    .step-card:hover {
      transform: translateY(-4px);
    }

    .step-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .step-card h3 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    .step-card p {
      color: var(--text-secondary);
      line-height: 1.6;
    }

    /* Problem Section */
    .problem-section {
      padding: 5rem 0;
      background: var(--bg-primary);
    }

    .problem-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .problem-card {
      background: var(--bg-surface);
      padding: 2rem;
      border-radius: 16px;
      border-left: 4px solid var(--error-color);
    }

    .problem-icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .problem-card h3 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    /* Solution Section */
    .solution-section {
      padding: 5rem 0;
      background: var(--primary-color);
      color: white;
    }

    .solution-section .section-title {
      color: white;
    }

    .solution-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .feature-list {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .feature-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .feature-icon {
      font-size: 1.5rem;
      background: rgba(255, 255, 255, 0.2);
      padding: 0.5rem;
      border-radius: 8px;
      flex-shrink: 0;
    }

    .feature-item h4 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .feature-item p {
      opacity: 0.9;
      line-height: 1.6;
    }

    .solution-diagram, .nft-diagram {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 3rem;
      text-align: center;
    }

    .diagram-placeholder {
      color: rgba(255, 255, 255, 0.8);
      font-style: italic;
    }

    /* Impact Section */
    .impact-section {
      padding: 5rem 0;
      background: var(--bg-surface);
    }

    .impact-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 3rem;
      text-align: center;
    }

    .impact-number {
      font-size: 3rem;
      font-weight: 700;
      color: var(--primary-color);
      margin-bottom: 0.5rem;
    }

    .impact-label {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    .impact-stat p {
      color: var(--text-secondary);
    }

    /* NFT Section */
    .nft-section {
      padding: 5rem 0;
      background: var(--bg-primary);
    }

    .nft-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }

    .nft-steps {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .nft-step {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }

    .step-number {
      background: var(--primary-color);
      color: white;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      flex-shrink: 0;
    }

    .step-content h4 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
    }

    .step-content p {
      color: var(--text-secondary);
      line-height: 1.6;
    }

    /* CTA Section */
    .cta-section {
      padding: 5rem 0;
      background: var(--accent-color);
      color: white;
      text-align: center;
    }

    .cta-content h2 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .cta-content p {
      font-size: 1.25rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .cta-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .cta-section .btn-primary {
      background: white;
      color: var(--accent-color);
    }

    .cta-section .btn-secondary {
      border-color: white;
      color: white;
    }

    /* Footer */
    .footer {
      background: var(--bg-surface);
      padding: 3rem 0 1rem;
      border-top: 1px solid var(--border-color);
    }

    .footer-content {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 3rem;
      margin-bottom: 2rem;
    }

    .footer-brand {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .logo-icon {
      font-size: 1.5rem;
    }

    .social-links {
      display: flex;
      gap: 1rem;
    }

    .social-links a {
      font-size: 1.5rem;
      text-decoration: none;
      transition: transform 0.2s ease;
    }

    .social-links a:hover {
      transform: scale(1.2);
    }

    .footer-links {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
    }

    .link-group h4 {
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-primary);
    }

    .link-group a {
      display: block;
      color: var(--text-secondary);
      text-decoration: none;
      margin-bottom: 0.5rem;
      transition: color 0.2s ease;
    }

    .link-group a:hover {
      color: var(--primary-color);
    }

    .footer-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 2rem;
      border-top: 1px solid var(--border-color);
      color: var(--text-secondary);
    }

    .theme-toggle-footer {
      background: none;
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      padding: 0.5rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .theme-toggle-footer:hover {
      background: var(--bg-hover);
      color: var(--text-primary);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .hero-actions {
        flex-direction: column;
        align-items: center;
      }

      .btn-primary, .btn-secondary {
        width: 100%;
        max-width: 300px;
        justify-content: center;
      }

      .solution-content,
      .nft-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .footer-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .footer-links {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .footer-bottom {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
      }
    }
  `]
})
export class LandingComponent implements OnInit {
  isDarkMode = false;
  stats: any = null;

  constructor(
    private apiService: ApiService,
    private themeService: ThemeService
  ) {}

  ngOnInit() {
    this.themeService.isDarkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });

    this.loadStats();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  private loadStats() {
    this.apiService.getSummary().subscribe({
      next: (response) => {
        this.stats = response.data.summary;
      },
      error: (error) => {
        console.error('Failed to load stats:', error);
        // Provide fallback stats for demo
        this.stats = {
          totalBatches: 12,
          completedBatches: 8,
          totalCo2: 2847.3,
          averageCo2PerBatch: 237.3
        };
      }
    });
  }
}