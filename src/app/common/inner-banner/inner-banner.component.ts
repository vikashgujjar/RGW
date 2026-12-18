import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-inner-banner',
  templateUrl: './inner-banner.component.html',
  styleUrl: './inner-banner.component.css'
})
export class InnerBannerComponent implements OnInit {
  pageTitle = '';

  routeTitleMap: { [key: string]: string } = {
    '/about-us': 'About Us',
    '/contact': 'Contact Us',
    '/blog': 'Our Blog',
    '/services': 'Our Services',
    '/teams': 'Our Team',
    '/': 'Home',
  };

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {}

  ngOnInit(): void {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.updateTitle();
    });
    this.updateTitle();
  }

  updateTitle(): void {
    const url = this.router.url.split('?')[0];
    if (this.routeTitleMap[url]) {
      this.pageTitle = this.routeTitleMap[url];
      return;
    }
    for (const prefix of ['/services/', '/blog/', '/teams/']) {
      if (url.startsWith(prefix)) {
        this.pageTitle = this.slugToTitle(url.split(prefix)[1]);
        return;
      }
    }
    this.pageTitle = 'Details Page';
  }

  private slugToTitle(slug: string): string {
    return slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }
}
