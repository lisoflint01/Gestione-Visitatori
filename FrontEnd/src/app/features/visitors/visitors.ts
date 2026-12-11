import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-visitors',
  imports: [],
  templateUrl: './visitors.html',
  styleUrl: './visitors.scss',
})
export class Visitors implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);

  guests: any[] = [];

  ngOnInit() {
    this.http.get<any[]>('http://localhost:5099/api/visitors').subscribe((data) => {
      this.guests = data.map((v) => ({
        name: v.name ?? '',
        company: v.company ?? '',
        reason: v.reason ?? '',
        host: v.host ?? '',
        date: v.oraIngresso?.slice(0, 10) ?? '',
        entryTime: v.oraIngresso?.slice(11, 16) ?? '',
        exitTime: v.oraUscita?.slice(11, 16) ?? '',
      }));
      this.cdr.detectChanges();
    });
  }
}