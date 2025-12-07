// src/app/core/document.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {
  private readonly BASE_URL = '/api-efact-ose/v1/';
  private readonly TEST_TICKET = '571cc3a3-5b1f-4855-af26-0de6e7c5475f'; 

  constructor(private http: HttpClient) { }

  getPdf(ticket: string = this.TEST_TICKET): Observable<Blob> {
    const url = `${this.BASE_URL}pdf/${ticket}`; 
    return this.http.get(url, { responseType: 'blob' });
  }

  getCdr(ticket: string = this.TEST_TICKET): Observable<Blob> {
    const url = `${this.BASE_URL}cdr/${ticket}`; 
    return this.http.get(url, { responseType: 'blob' });
  }

  getXml(ticket: string = this.TEST_TICKET): Observable<string> {
    const url = `${this.BASE_URL}xml/${ticket}`; 
    return this.http.get(url, { responseType: 'text' });
  }
}