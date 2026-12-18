import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { filter } from 'rxjs/operators';

declare const bootstrap: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'RGW Global Real Estate';
  appointmentForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router,
    private fb: FormBuilder,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.appointmentForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });

    if (isPlatformBrowser(this.platformId)) {
      this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e: any) => {
        const url = e.urlAfterRedirects.split('?')[0];
        if (url === '/' || url === '/home') {
          this.checkAndShowModal();
        }
      });
    }
  }

  onSubmitAppointment(): void {
    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' });
    this.http.post('https://formsubmit.co/ajax/sales@rgw-global.com', this.appointmentForm.value, { headers }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.appointmentForm.reset();
        setTimeout(() => {
          const modalEl = document.getElementById('appointmentModal');
          if (modalEl && typeof bootstrap !== 'undefined') {
            const modal = bootstrap.Modal.getInstance(modalEl);
            if (modal) modal.hide();
          }
          this.submitSuccess = false;
        }, 2500);
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Error sending message', err);
        alert('There was an error sending your appointment request. Please make sure you have activated your email with FormSubmit.');
      },
    });
  }

  // Shows the appointment popup on the home page at most once every 24 hours.
  checkAndShowModal(): void {
    setTimeout(() => {
      const lastShown = localStorage.getItem('appointmentModalShownTime');
      const now = new Date().getTime();
      const oneDay = 24 * 60 * 60 * 1000;
      if (!lastShown || now - parseInt(lastShown, 10) > oneDay) {
        const modalEl = document.getElementById('appointmentModal');
        if (modalEl && typeof bootstrap !== 'undefined') {
          let modal = bootstrap.Modal.getInstance(modalEl);
          if (!modal) modal = new bootstrap.Modal(modalEl);
          modal.show();
          localStorage.setItem('appointmentModalShownTime', now.toString());
        }
      }
    }, 500);
  }
}
