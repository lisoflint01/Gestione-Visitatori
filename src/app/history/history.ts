import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-history',
  imports: [FormsModule],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {
  guest = {
    name: 'lisandro',
    company: 'component',
    reason:'volevo contrattare per un contratto che mi interessava',
    host: 'giorgia',
    date: '02/12/2026',
    entryTime: '10:45',
    exitTime: '10:45'
  }

  searchGuest = {
    name: '',
    company: '',
    reason:'',
    host: '',
    date: '',
    entryTime: '',
    exitTime: ''
  }
  
  filterVisitors() {
    console.log(this.guest)
  }
}