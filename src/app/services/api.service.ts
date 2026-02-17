import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  getPersonajes() {
    return this.http.get('https://dragonball-api.com/api/characters?limit=10');
  }

  getPersonajePorId(id: string) {
    return this.http.get(`https://dragonball-api.com/api/characters/${id}`);
  }

  getUbicacion(): Observable<any> {
    return this.http.get('https://ipapi.co/json/');
  }

  getClima(lat: number, lon: number): Observable<any> {
    return this.http.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
  }
}