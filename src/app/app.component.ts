import { Component } from '@angular/core';
import { UploadService } from './services/upload.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Resume Analyzer</h2>

    <input type="file" (change)="onFileSelected($event)" />
    <button (click)="upload()">Upload</button>

    <div *ngIf="result">
      <h3>Skills:</h3>
      <p>{{ result.skills }}</p>

      <h3>Score:</h3>
      <p>{{ result.score }}</p>

      <h3>Role:</h3>
      <p>{{ result.role }}</p>
      <h3>missingSkills:</h3>
      <p>{{ result.missingSkills }}</p>
    </div>
  `
})
export class AppComponent {

  selectedFile!: File;
  result: any;

  constructor(private uploadService: UploadService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  upload() {
    console.log("Upload clicked");  
    if (!this.selectedFile) return;

    this.uploadService.uploadResume(this.selectedFile)
      .subscribe((res: any) => {
        console.log(res);
        this.result = res;
      });
  }
}