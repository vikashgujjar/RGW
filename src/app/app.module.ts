import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './common/header/header.component';
import { FooterComponent } from './common/footer/footer.component';
import { InnerBannerComponent } from './common/inner-banner/inner-banner.component';
import { HomeComponent } from './site/home/home.component';
import { AboutUsComponent } from './site/about-us/about-us.component';
import { DepartmentDetailComponent } from './DetailPage/department-detail/department-detail.component';
import { BlogDetailComponent } from './DetailPage/blog-detail/blog-detail.component';
import { DoctorDetailComponent } from './DetailPage/doctor-detail/doctor-detail.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    InnerBannerComponent,
    HomeComponent,
    AboutUsComponent,
    DepartmentDetailComponent,
    BlogDetailComponent,
    DoctorDetailComponent,
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule,
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withFetch()),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
