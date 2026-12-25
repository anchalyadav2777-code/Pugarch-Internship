
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Inspection {
  id: number;
  facility: string;
  inspector: string;
  date: string;
  cleanliness: number;
  odor: number;
  remarks: string;
}

export interface InspectionResponse {
  success: boolean;
  count?: number;
  message?: string;
  data: Inspection[] | Inspection;
}

@Injectable({
  providedIn: 'root'
})
export class InspectionService {
  private apiUrl = 'http://localhost:5002/api/inspections';

  constructor(private http: HttpClient) {}

  getInspections(): Observable<InspectionResponse> {
    return this.http.get<InspectionResponse>(this.apiUrl);
  }

  createInspection(
    inspection: Omit<Inspection, 'id'>
  ): Observable<InspectionResponse> {
    return this.http.post<InspectionResponse>(
      this.apiUrl,
      inspection
    );
  }
}
