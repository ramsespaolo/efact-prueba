// src/app/document/viewer/viewer.component.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DocumentService } from '../../app/core/document.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common'; // Para *ngIf
import { AuthService } from '../../app/core/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-viewer',
  templateUrl: './viewer.component.html',
  styleUrls: ['./viewer.component.css'],
  imports: [CommonModule], // Importar módulos internos aquí (Standalone)
  standalone: true 
})
export class ViewerComponent implements OnInit {
  pdfUrl: SafeResourceUrl | null = null;
  loading: boolean = false;
  isDownloading: boolean = false; // Nueva propiedad para descargas
  currentView: 'pdf' | 'xml' | 'cdr' = 'pdf';
  xmlContent: string = '';
  cdrContent: string = '';
  errorMessage: string = '';

  constructor(
    private docService: DocumentService,
    private sanitizer: DomSanitizer, // Clave para el visor de PDF
    private authService: AuthService,
    private router: Router,
    private cdRef: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadPdf(); 
  }

  // --- Lógica de Visualización ---
  loadPdf(): void {
    this.loading = true;
    this.currentView = 'pdf';
    this.errorMessage = '';
    this.docService.getPdf().subscribe({
      next: (blob: Blob) => {
        const url = URL.createObjectURL(blob);
        // Sanitizar la URL para permitir que Angular la cargue en un iframe
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url); 
        this.loading = false;
        this.cdRef.detectChanges();
      },
      error: (err: any) => {
        this.errorMessage = 'No se pudo cargar el PDF. Error: ' + (err.message || 'Desconocido');
        this.loading = false;
        this.cdRef.detectChanges();
        console.error('Error al obtener PDF:', err);
      }
    });
  }

  loadXml(): void {
    this.loading = true;
    this.currentView = 'xml';
    this.errorMessage = '';
    this.docService.getXml().subscribe({
      next: (text: string) => {
        this.xmlContent = text;
        this.loading = false;
        this.cdRef.detectChanges();
      },
      error: (err: any) => {
        this.errorMessage = 'No se pudo cargar el XML.';
        this.loading = false;
        this.cdRef.detectChanges();
        console.error('Error al obtener XML:', err);
      }
    });
  }

  loadCdr(): void {
    this.loading = true;
    this.currentView = 'cdr';
    this.errorMessage = '';
    this.docService.getCdr().subscribe({
      next: async (blob: Blob) => {
        try {
          this.cdrContent = await blob.text();
        } catch (e) {
          this.cdrContent = 'No se pudo leer el contenido del CDR como texto.';
        }
        this.loading = false;
        this.cdRef.detectChanges();
      },
      error: (err: any) => {
        this.errorMessage = 'No se pudo cargar el CDR.';
        this.loading = false;
        this.cdRef.detectChanges();
        console.error('Error al obtener CDR:', err);
      }
    });
  }

  // --- Lógica de Descarga ---
  downloadFile(type: 'pdf' | 'xml' | 'cdr'): void {
    this.isDownloading = true; // Usar la nueva propiedad
    this.errorMessage = '';
    this.cdRef.detectChanges();

    let obs: Observable<Blob | string>;
    let filename: string;

    if (type === 'pdf') {
      obs = this.docService.getPdf();
      filename = 'comprobante.pdf';
    } else if (type === 'cdr') {
      obs = this.docService.getCdr();
      filename = 'cdr.zip'; 
    } else { // XML
      obs = this.docService.getXml();
      filename = 'documento.xml';
    }

    obs.subscribe({
      next: (data: Blob | string) => {
        // Convierte el texto XML a Blob para la descarga
        const blob = (typeof data === 'string') ? new Blob([data], { type: 'text/xml' }) : data;
        
        // Crea un enlace temporal y fuerza la descarga
        const a = document.createElement('a');
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
a.click();
        
        URL.revokeObjectURL(url);
        document.body.removeChild(a);

        this.isDownloading = false; // Finalizar descarga
        this.cdRef.detectChanges();
      },
      error: (err: any) => {
        this.errorMessage = `No se pudo descargar ${type.toUpperCase()}.`;
        this.isDownloading = false; // Finalizar descarga en caso de error
        this.cdRef.detectChanges();
        console.error('Error de descarga:', err);
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}