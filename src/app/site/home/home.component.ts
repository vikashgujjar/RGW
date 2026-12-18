import { AfterViewInit, Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import Swiper from 'swiper/bundle';
import Splide from '@splidejs/splide';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, AfterViewInit {
  contactForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private fb: FormBuilder,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      message: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' });
    this.http.post('https://formsubmit.co/ajax/sales@rgw-global.com', this.contactForm.value, { headers }).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.contactForm.reset();
        setTimeout(() => (this.submitSuccess = false), 5000);
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Error sending message', err);
        alert('There was an error sending your message. Please make sure you have activated your email with FormSubmit.');
      },
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    setTimeout(() => {
      const addressSlider = new Swiper('.ul-banner-address-slider', {
        slidesPerView: 1, loop: true, speed: 1500, autoplay: { delay: 3000 },
      });

      new Swiper('.ul-banner-slider', {
        slidesPerView: 1, loop: true, autoplay: { delay: 3000 }, speed: 1500, spaceBetween: 0,
        navigation: { nextEl: '.ul-banner-slider-nav .next', prevEl: '.ul-banner-slider-nav .prev' },
        pagination: {
          el: '.ul-banner-slider-pagination',
          clickable: true,
          renderBullet: (index: number, className: string) => {
            const number = String(index + 1).padStart(2, '0');
            return `<span class="${className}">${number}</span>`;
          },
        },
        thumbs: { swiper: addressSlider },
      });

      new Splide('.ul-featured-properties-title-slider', {
        arrows: false, pagination: false, type: 'loop', drag: 'free', focus: 'center',
        perPage: 9, autoWidth: true, gap: 15, autoScroll: { speed: 1.5 },
      } as any).mount({ AutoScroll });

      new Swiper('.ul-featured-properties-slider', {
        slidesPerView: 4, loop: true, autoplay: { delay: 3000 },
        navigation: { nextEl: '.ul-featured-properties-slider-nav .next', prevEl: '.ul-featured-properties-slider-nav .prev' },
        breakpoints: { 0: { slidesPerView: 1 }, 480: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1400: { slidesPerView: 4 } },
      });

      new Swiper('.ul-facilities-img-slider', {
        slidesPerView: 'auto', spaceBetween: 20, loop: true, autoplay: { delay: 3000 },
        navigation: { nextEl: '.ul-facilities-img-slider-nav .next', prevEl: '.ul-facilities-img-slider-nav .prev' },
      });

      new Swiper('.ul-testimonial-slider', {
        slidesPerView: 1.3, spaceBetween: 30, loop: true, autoplay: { delay: 3000 },
        pagination: { el: '.ul-testimonial-slider-pagination', clickable: true },
        breakpoints: {
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          992: { slidesPerView: 1.3, spaceBetween: 27 },
          1800: { spaceBetween: 30 },
        },
      });
    });
  }
}
