import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NasaService {
  private apiKey = 'NGIljHPdaBlh7LLq6Cd8JcDKfNY01KpZX1XdQSKo'; 

  constructor(private http: HttpClient) { }

  getImagenDelDia() {
    return this.http.get(`https://api.nasa.gov/planetary/apod?api_key=${this.apiKey}`);
  }
}