import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-check-in',
  imports: [FormsModule],
  templateUrl: './check-in.html',
  styleUrl: './check-in.scss',
})
export class CheckIn {
  guest = {
    name: '',
    company: '',
    host: '',
    reason:''
  }

  saveEntry() {
    console.log(this.guest)
  }
}
