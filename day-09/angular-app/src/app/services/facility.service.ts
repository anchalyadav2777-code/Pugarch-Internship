
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Facility {
  id: number;
  name: string;
  location: string;
  cleanliness: number;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class FacilityService {

  private apiUrl = 'http://localhost:5002/api/facilities';

  constructor(private http: HttpClient) {}

  getFacilities(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getFacilityById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
}
