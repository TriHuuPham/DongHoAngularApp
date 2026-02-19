import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-trangchu',
  templateUrl: './trangchu.component.html',
  standalone: false,
  styleUrl: './trangchu.component.css'
})
export class TrangChuComponent implements OnInit {
  constructor(private http: HttpClient) {}

  ngOnInit() {
  }
}
