import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { ApiService } from '../../services/api.service';
import { NotificationService } from '../../services/notification.service';
import { BatchRow, Summary } from '../../models/api.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="dashboard">
      <div class="dashboard-header">
        <h1>Supply Chain Dashboard</h1>
        <button class="refresh-btn" (click)="loadData()" [disabled]="loading">
          <span class="refresh-icon" [class.spinning]="loading">🔄</span>
          Refresh
        </button>
      </div>

      <!-- Summary Cards -->
      <div class="summary-cards" *ngIf="summary">
        <div class="summary-card">
          <div class="card-icon">📦</div>
          <div class="card-content">
            <div class="card-value">{{ summary.totalBatches }}</div>
            <div class="card-label">Total Batches</div>
          </div>
        </div>
        
        <div class="summary-card">
          <div class="card-icon">✅</div>
          <div class="card-content">
            <div class="card-value">{{ summary.completedBatches }}</div>
            <div class="card-label">Completed</div>
          </div>
        </div>
        
        <div class="summary-card">
          <div class="card-icon">🌍</div>
          <div class="card-content">
            <div class="card-value">{{ summary.totalCo2.toFixed(1) }}t</div>
            <div class="card-label">Total CO₂</div>
          </div>
        </div>
        
        <div class="summary-card">
          <div class="card-icon">📊</div>
          <div class="card-content">
            <div class="card-value">{{ summary.averageCo2PerBatch.toFixed(1) }}t</div>
            <div class="card-label">Avg CO₂/Batch</div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="filters">
        <div class="search-box">
          <input 
            type="text" 
            placeholder="Search by Batch ID..." 
            [(ngModel)]="searchTerm"
            (input)="filterBatches()"
            class="search-input"
          >
        </div>
        
        <div class="filter-toggles">
          <label class="toggle-label">
            <input 
              type="checkbox" 
              [(ngModel)]="showOnlyIncomplete"
              (change)="filterBatches()"
            >
            Show only incomplete
          </label>
          
          <label class="toggle-label">
            <input 
              type="checkbox" 
              [(ngModel)]="showOnlyMintable"
              (change)="filterBatches()"
            >
            Show only mintable
          </label>
        </div>
      </div>

      <!-- Batches Table -->
      <div class="batches-section">
        <h2>Batches</h2>
        
        <div class="table-container" *ngIf="!loading; else loadingTemplate">
          <table class="batches-table" *ngIf="filteredBatches.length > 0; else emptyTemplate">
            <thead>
              <tr>
                <th>Batch ID</th>
                <th>Stages</th>
                <th>Total CO₂</th>
                <th>Status</th>
                <th>NFT Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let batch of filteredBatches" class="batch-row">
                <td>
                  <a [routerLink]="['/batch', batch.batchId]" class="batch-link">
                    {{ batch.batchId }}
                  </a>
                </td>
                <td>
                  <div class="stages-indicator">
                    <span class="stage-count">{{ batch.stages }}/3</span>
                    <div class="progress-bar">
                      <div 
                        class="progress-fill" 
                        [style.width.%]="(batch.stages / 3) * 100"
                      ></div>
                    </div>
                  </div>
                </td>
                <td class="co2-value">{{ batch.totalCo2.toFixed(1) }}t</td>
                <td>
                  <span 
                    class="status-badge"
                    [class]="getStatusClass(batch)"
                  >
                    {{ getStatusText(batch) }}
                  </span>
                </td>
                <td>
                  <span 
                    class="nft-badge"
                    [class]="getNftStatusClass(batch)"
                  >
                    {{ getNftStatusText(batch) }}
                  </span>
                </td>
                <td>
                  <button 
                    class="mint-btn"
                    [disabled]="!canMintNft(batch) || mintingBatch === batch.batchId"
                    (click)="mintNft(batch.batchId)"
                  >
                    <span *ngIf="mintingBatch === batch.batchId" class="spinner">⏳</span>
                    {{ mintingBatch === batch.batchId ? 'Minting...' : 'Mint NFT' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <ng-template #loadingTemplate>
      <div class="loading-state">
        <div class="spinner-large">⏳</div>
        <p>Loading dashboard data...</p>
      </div>
    </ng-template>

    <ng-template #emptyTemplate>
      <div class="empty-state">
        <div class="empty-icon">📦</div>
        <h3>No batches found</h3>
        <p>{{ getEmptyStateMessage() }}</p>
        <button class="btn-primary" routerLink="/batch">
          Create First Batch
        </button>
      </div>
    </ng-template>
  `,
  styles: [`
    .dashboard {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .dashboard-header h1 {
      font-size: 2rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0;
    }

    .refresh-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .refresh-btn:hover:not(:disabled) {
      background: var(--bg-hover);
    }

    .refresh-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .refresh-icon {
      font-size: 1.2rem;
      transition: transform 0.5s ease;
    }

    .refresh-icon.spinning {
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    /* Summary Cards */
    .summary-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .summary-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: transform 0.2s ease;
    }

    .summary-card:hover {
      transform: translateY(-2px);
    }

    .card-icon {
      font-size: 2rem;
      background: var(--primary-color-10);
      padding: 0.75rem;
      border-radius: 8px;
    }

    .card-content {
      flex: 1;
    }

    .card-value {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 0.25rem;
    }

    .card-label {
      color: var(--text-secondary);
      font-size: 0.9rem;
      font-weight: 500;
    }

    /* Filters */
    .filters {
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 2rem;
      display: flex;
      gap: 2rem;
      align-items: center;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1;
      min-width: 250px;
    }

    .search-input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      background: var(--bg-primary);
      color: var(--text-primary);
      font-size: 1rem;
    }

    .search-input:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px var(--primary-color-10);
    }

    .filter-toggles {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
    }

    .toggle-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-primary);
      cursor: pointer;
      font-weight: 500;
    }

    .toggle-label input[type="checkbox"] {
      width: 1.2rem;
      height: 1.2rem;
      accent-color: var(--primary-color);
    }

    /* Batches Section */
    .batches-section h2 {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 1.5rem;
    }

    .table-container {
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      overflow: hidden;
    }

    .batches-table {
      width: 100%;
      border-collapse: collapse;
    }

    .batches-table th {
      background: var(--bg-hover);
      color: var(--text-primary);
      font-weight: 600;
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
    }

    .batches-table td {
      padding: 1rem;
      border-bottom: 1px solid var(--border-color);
      color: var(--text-primary);
    }

    .batch-row:hover {
      background: var(--bg-hover);
    }

    .batch-link {
      color: var(--primary-color);
      text-decoration: none;
      font-weight: 600;
    }

    .batch-link:hover {
      text-decoration: underline;
    }

    .stages-indicator {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .stage-count {
      font-weight: 600;
      min-width: 2rem;
    }

    .progress-bar {
      flex: 1;
      height: 6px;
      background: var(--bg-hover);
      border-radius: 3px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: var(--primary-color);
      transition: width 0.3s ease;
    }

    .co2-value {
      font-weight: 600;
      color: var(--accent-color);
    }

    .status-badge, .nft-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-active {
      background: var(--warning-bg);
      color: var(--warning-color);
    }

    .status-complete {
      background: var(--success-bg);
      color: var(--success-color);
    }

    .nft-not-minted {
      background: var(--info-bg);
      color: var(--info-color);
    }

    .nft-minted {
      background: var(--success-bg);
      color: var(--success-color);
    }

    .mint-btn {
      background: var(--primary-color);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .mint-btn:hover:not(:disabled) {
      background: var(--primary-color-dark);
    }

    .mint-btn:disabled {
      background: var(--bg-hover);
      color: var(--text-secondary);
      cursor: not-allowed;
    }

    .spinner {
      animation: spin 1s linear infinite;
    }

    /* Loading and Empty States */
    .loading-state, .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: var(--text-secondary);
    }

    .spinner-large {
      font-size: 3rem;
      margin-bottom: 1rem;
      animation: spin 1s linear infinite;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    .empty-state h3 {
      font-size: 1.5rem;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      margin-bottom: 2rem;
    }

    .btn-primary {
      background: var(--primary-color);
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      text-decoration: none;
      display: inline-block;
      transition: background 0.2s ease;
    }

    .btn-primary:hover {
      background: var(--primary-color-dark);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .dashboard {
        padding: 1rem;
      }

      .dashboard-header {
        flex-direction: column;
        gap: 1rem;
        align-items: stretch;
      }

      .filters {
        flex-direction: column;
        align-items: stretch;
        gap: 1rem;
      }

      .filter-toggles {
        justify-content: center;
      }

      .table-container {
        overflow-x: auto;
      }

      .batches-table {
        min-width: 600px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  loading = false;
  summary: Summary | null = null;
  batches: BatchRow[] = [];
  filteredBatches: BatchRow[] = [];
  
  searchTerm = '';
  showOnlyIncomplete = false;
  showOnlyMintable = false;
  mintingBatch: string | null = null;

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadData();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadData() {
    this.loading = true;
    
    this.apiService.getSummary()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.summary = response.data.summary;
          this.batches = response.data.batches;
          this.filterBatches();
          this.loading = false;
        },
        error: (error) => {
          this.notificationService.error(`Failed to load dashboard data: ${error.message}`);
          this.loading = false;
        }
      });
  }

  filterBatches() {
    let filtered = [...this.batches];

    // Search filter
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(batch => 
        batch.batchId.toLowerCase().includes(term)
      );
    }

    // Incomplete filter
    if (this.showOnlyIncomplete) {
      filtered = filtered.filter(batch => !batch.supplyChainComplete);
    }

    // Mintable filter
    if (this.showOnlyMintable) {
      filtered = filtered.filter(batch => this.canMintNft(batch));
    }

    this.filteredBatches = filtered;
  }

  canMintNft(batch: BatchRow): boolean {
    return batch.supplyChainComplete && !batch.nftMinted;
  }

  getStatusClass(batch: BatchRow): string {
    return batch.supplyChainComplete ? 'status-complete' : 'status-active';
  }

  getStatusText(batch: BatchRow): string {
    return batch.supplyChainComplete ? 'Complete' : 'Active';
  }

  getNftStatusClass(batch: BatchRow): string {
    return batch.nftMinted ? 'nft-minted' : 'nft-not-minted';
  }

  getNftStatusText(batch: BatchRow): string {
    return batch.nftMinted ? 'Minted' : 'Not Minted';
  }

  getEmptyStateMessage(): string {
    if (this.searchTerm.trim()) {
      return `No batches found matching "${this.searchTerm}"`;
    }
    if (this.showOnlyIncomplete) {
      return 'No incomplete batches found';
    }
    if (this.showOnlyMintable) {
      return 'No mintable batches found';
    }
    return 'Create your first batch to start tracking emissions';
  }

  mintNft(batchId: string) {
    this.mintingBatch = batchId;
    
    this.apiService.mintNft(batchId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.notificationService.success(`NFT minted successfully for batch ${batchId}!`);
          this.loadData(); // Refresh data
          this.mintingBatch = null;
          
          // Add confetti effect
          this.showConfetti();
        },
        error: (error) => {
          this.notificationService.error(`Failed to mint NFT: ${error.message}`);
          this.mintingBatch = null;
        }
      });
  }

  private showConfetti() {
    // Simple confetti effect using CSS animation
    const confetti = document.createElement('div');
    confetti.innerHTML = '🎉';
    confetti.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      font-size: 3rem;
      z-index: 9999;
      animation: confetti 2s ease-out forwards;
      pointer-events: none;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
      document.body.removeChild(confetti);
    }, 2000);
  }
}