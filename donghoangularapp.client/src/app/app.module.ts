import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TrangChuComponent } from './TrangChu/trangchu.component';
import { SanPhamComponent } from './SanPham/sanpham.component';
import { ChiTietSanPhamComponent } from './ChiTietSanPham/chitietsanpham.component';

@NgModule({
  declarations: [
    AppComponent,
    TrangChuComponent,
    SanPhamComponent,
    ChiTietSanPhamComponent
  ],
  imports: [
    BrowserModule, HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
