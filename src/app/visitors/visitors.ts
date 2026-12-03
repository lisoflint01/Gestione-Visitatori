import { Component } from '@angular/core';

@Component({
  selector: 'app-visitors',
  imports: [],
  templateUrl: './visitors.html',
  styleUrl: './visitors.scss',
})
export class Visitors {
  guest = {
    name: 'lisandro',
    company: 'component',
    reason:'volevo contrattare per un contratto che mi interessava',
    host: 'giorgia',
    date: '02/12/2026',
    entryTime: '10:45',
    exitTime: '10:45'
  }
}

