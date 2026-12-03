import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  guest = {
    name: 'lisandro',
    company: 'component',
    reason:'volevo contrattare per un contratto che mi interessava',
    host: 'giorgia',
    entryTime: '10:45',
  }
}
