import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { 
  BatchRequest, 
  TransportRequest, 
  RetailRequest, 
  ApiResponse, 
  SummaryResponse, 
  MintNftResponse,
  BatchRow
} from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  submitBatch(request: BatchRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/batch`, request)
      .pipe(catchError(this.handleError));
  }

  submitTransport(request: TransportRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/transport`, request)
      .pipe(catchError(this.handleError));
  }

  submitRetail(request: RetailRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(`${this.baseUrl}/retail`, request)
      .pipe(catchError(this.handleError));
  }

  getSummary(): Observable<SummaryResponse> {
    return this.http.get<SummaryResponse>(`${this.baseUrl}/summary`)
      .pipe(catchError(this.handleError));
  }

  mintNft(batchId: string): Observable<MintNftResponse> {
    return this.http.post<MintNftResponse>(`${this.baseUrl}/mint-nft/${batchId}`, {})
      .pipe(catchError(this.handleError));
  }

  getBatchDetail(batchId: string): Observable<BatchRow> {
    return this.getSummary().pipe(
      map(response => {
        const batch = response.data.batches.find(b => b.batchId === batchId);
        if (!batch) {
          throw new Error(`Batch ${batchId} not found`);
        }
        return batch;
      })
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unexpected error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      switch (error.status) {
        case 400:
          errorMessage = error.error?.message || 'Invalid request data';
          break;
        case 404:
          errorMessage = 'Resource not found';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = `Error ${error.status}: ${error.error?.message || error.message}`;
      }
    }
    
    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}