import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  private apiUrl = 'http://localhost:3000/upload';

  constructor(private http: HttpClient) {}

  uploadResume(file: File) {
  const formData = new FormData();
  formData.append('resume', file);

  return this.http.post('http://localhost:3000/upload', formData);
}
  }
