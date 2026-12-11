import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-check-in',
  imports: [FormsModule],
  templateUrl: './check-in.html',
  styleUrl: './check-in.scss',
})
export class CheckIn {
  private http = inject(HttpClient);

  guest = {
    name: '',
    company: '',
    host: '',
    reason:''
  }

  saveEntry() {
    this.http
      .post('http://localhost:5099/api/guestcheckinout/check-in', this.guest)
      .subscribe((risposta) => {
        const win = window.open('', '_blank');
        if (win) {
          win.document.write(`<pre>${JSON.stringify(risposta, null, 2)}</pre>`);
          win.document.close();
        }
      });
  }
}
