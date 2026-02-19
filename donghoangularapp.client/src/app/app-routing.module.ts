import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TrangChuComponent } from './TrangChu/trangchu.component';
import { SanPhamComponent } from './SanPham/sanpham.component';
import { ChiTietSanPhamComponent } from './ChiTietSanPham/chitietsanpham.component';

const routes: Routes = [
  { path: '', component: TrangChuComponent },
  { path: 'trang-chu', component: TrangChuComponent },
  { path: 'san-pham', component: SanPhamComponent },
  { path: 'chi-tiet-san-pham', component: ChiTietSanPhamComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
