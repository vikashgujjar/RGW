import { AfterViewInit, Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { filter } from 'rxjs/operators';
import Swiper from 'swiper/bundle';

/**
 * Shared page component for /about-us, /services, /teams, /contact, /blog and the
 * info pages (/faq, /guide, /help-center, /privacy-policy, /terms-of-service, /trust-safety).
 * The template shows the section that matches `currentRoute`.
 */
@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent implements AfterViewInit {
  currentRoute = '';
  teamMembers = [{ link: "gunjan-walia", name: "Gunjan Walia ", position: "Founder & CEO", image: "../img/teams/gunjan.jpeg" }, { link: "ritika-walia", name: "Ritika Walia", position: "Managing Director", image: "../img/teams/Ritika.png" }, { link: "sahil", name: "Sahil Sachdeva", position: "Lead Property Consultant", image: "../img/teams/sahil.jpeg" }, { link: "navdeep-kaur", name: "Navdeep Kaur", position: "Lead Property Consultant", image: "../img/teams/navdeep.jpeg" }, { link: "Aftab-Mohd", name: "Aftab Mohd", position: "Regional Head Jammu & Kashmir (India)", image: "../img/teams/AftabMohd.jpeg" }, { link: "stephen-khamis", name: "Stephen Khamis", position: "Sales Executive", image: "../img/teams/StephenKhamis.jpeg" }, { link: "shamim-kunuhira", name: "Shamim Kunuhira", position: "Sales Executive", image: "../img/teams/ShamimKunuhira .jpeg" }];
  blogs = [{ title: "The Future of Urban Development & Smart Cities", description: "Exploring how technology and sustainable design are shaping the cities of tomorrow.", image: "../img/property/about_us_office.png", link: "future-urban-development" }, { title: "Navigating Commercial Real Estate Markets", description: "A comprehensive guide to identifying high-growth opportunities in office and retail sectors.", image: "../img/property/property_commercial.png", link: "navigating-commercial-markets" }, { title: "Strategic Asset Management for Long-term ROI", description: "How professional property management can significantly increase your investment returns.", image: "../img/property/service_property_mgmt.png", link: "strategic-asset-management" }];
  departments = [{ title: "Commercial Real Estate", description: "Expert solutions for office spaces and retail hubs across global markets.", img: "../img/property/property_commercial.png", manager: "John Doe", id: "commercial-real-estate" }, { title: "Residential Investment", description: "Luxury living and sustainable housing solutions for families and investors.", img: "../img/property/property_residential.png", manager: "Sarah Smith", id: "residential-investment" }, { title: "Industrial & Logistics", description: "Strategic industrial property management and warehouse solutions.", img: "../img/property/property_industrial.png", manager: "Michael Vane", id: "industrial-logistics" }, { title: "Asset Management", description: "Maximizing ROI through strategic property portfolios and management.", img: "../img/property/service_property_mgmt.png", manager: "Karen Lee", id: "asset-management" }, { title: "Urban Planning", description: "Developing resilient communities through innovative urban design.", img: "../img/property/about_us_office.png", manager: "Chris Taylor", id: "urban-planning" }];
  contactInfo = { phone: "+971 527626759", email: "sales@rgw-global.com", address: "#107, Al Diyar, Rag Biz HQ Business Centre, Al Wasl, Dubai-UAE", socials: [{ icon: "flaticon-instagram", link: "https://www.instagram.com/gunjanwalia_dxb?igsh=aWJod3Y1MHZ6aXdw&utm_source=qr" }, { icon: "flaticon-play", link: "https://www.tiktok.com/@gunjanwalia_dxb?_r=1&_t=ZS-95fFJ95AIZo" }, { icon: "flaticon-linkedin", link: "https://www.linkedin.com/in/gunjan-walia-47569a61?utm_source=share_via&utm_content=profile&utm_medium=member_ios" }], subjects: ["General Inquiry", "Property Investment", "Partnerships"] };
  contactForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private router: Router,
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.currentRoute = e.urlAfterRedirects;
    });
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      subject: [this.contactInfo.subjects[0], Validators.required],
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
        this.contactForm.patchValue({ subject: this.contactInfo.subjects[0] });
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
      new Swiper('.ul-partners-slider', {
        slidesPerView: 2, loop: true, autoplay: true, spaceBetween: 30,
        breakpoints: { 480: { slidesPerView: 3 }, 768: { slidesPerView: 4 }, 992: { slidesPerView: 5 }, 1200: { slidesPerView: 6, spaceBetween: 80 } },
      });
      new Swiper('.ul-features-slider', {
        slidesPerView: 1, loop: true, autoplay: true, spaceBetween: 15,
        pagination: { el: '.ul-features-slider-pagination', type: 'progressbar' },
        navigation: { prevEl: '.ul-features-slider-prev', nextEl: '.ul-features-slider-next' },
        breakpoints: {
          480: { slidesPerView: 2 },
          576: { spaceBetween: 15, slidesPerView: 3 },
          1200: { spaceBetween: 20, slidesPerView: 3 },
          1680: { slidesPerView: 3, spaceBetween: 26 },
          1700: { slidesPerView: 3, spaceBetween: 30 },
        },
      });
    });
  }
}
