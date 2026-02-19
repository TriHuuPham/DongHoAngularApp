import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sanpham',
  templateUrl: './sanpham.component.html',
  standalone: false,
  styleUrl: './sanpham.component.css'
})
export class SanPhamComponent implements OnInit {
  constructor(private http: HttpClient) { }

  ngOnInit() {
  }
}
