import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ctsanpham',
  templateUrl: './chitietsanpham.component.html',
  standalone: false,
  styleUrl: './chitietsanpham.component.css'
})
export class ChiTietSanPhamComponent implements OnInit {
  constructor(private http: HttpClient) { }

  ngOnInit() {
  }
}
