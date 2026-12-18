import { AfterViewInit, Component, HostListener, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import Swiper from 'swiper/bundle';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit, AfterViewInit {
  isBrowser = false;
  isDesktop = true;

  constructor(@Inject(PLATFORM_ID) private platformId: object, private router: Router) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.isDesktop = window.innerWidth >= 992;
      this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
        window.scrollTo(0, 0);
      });
    }
  }

  ngOnInit(): void {
    if (this.isBrowser) this.updateMenuPosition();
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    const sidebar = document.querySelector('.ul-sidebar');
    const opener = document.querySelector('.ul-header-sidebar-opener');
    const closer = document.querySelector('.ul-sidebar-closer');
    if (opener && sidebar) opener.addEventListener('click', () => sidebar.classList.add('active'));
    if (closer && sidebar) closer.addEventListener('click', () => sidebar.classList.remove('active'));

    const preloader = document.getElementById('preloader');
    if (preloader) preloader.style.display = 'none';
    document.body.style.position = 'static';

    new Swiper('.ul-sidebar-slider', {
      slidesPerView: 1.8,
      spaceBetween: 30,
      loop: true,
      autoplay: true,
      navigation: { nextEl: '.ul-sidebar-slider-nav .next', prevEl: '.ul-sidebar-slider-nav .prev' },
      breakpoints: { 0: { slidesPerView: 1 }, 1400: { slidesPerView: 1.8, spaceBetween: 30 } },
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!this.isBrowser) return;
    const header = document.querySelector('.ul-header');
    if (header) header.classList.toggle('sticky', window.scrollY > 80);
  }

  @HostListener('window:resize')
  onResize(): void {
    if (this.isBrowser) this.updateMenuPosition();
  }

  updateMenuPosition(): void {
    this.isDesktop = window.innerWidth >= 992;
  }
}
