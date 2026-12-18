import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './site/home/home.component';
import { AboutUsComponent } from './site/about-us/about-us.component';
import { DepartmentDetailComponent } from './DetailPage/department-detail/department-detail.component';
import { BlogDetailComponent } from './DetailPage/blog-detail/blog-detail.component';
import { DoctorDetailComponent } from './DetailPage/doctor-detail/doctor-detail.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  // Handles /about-us, /services, /teams, /contact, /blog, /faq, /guide, /help-center,
  // /privacy-policy, /terms-of-service and /trust-safety (AboutUsComponent switches on the URL).
  { path: ':v1', component: AboutUsComponent },
  { path: 'departments/:v1', component: DepartmentDetailComponent },
  { path: 'blog/:v1', component: BlogDetailComponent },
  { path: 'teams/:v1', component: DoctorDetailComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    anchorScrolling: 'enabled',
    scrollPositionRestoration: 'enabled',
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
