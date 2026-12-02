import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-check-out',
  imports: [FormsModule],
  templateUrl: './check-out.html',
  styleUrl: './check-out.scss',
})
export class CheckOut {
  guest = {
    name: '',
    pin: ''
  }

  saveExit() {
    console.log(this.guest)
  }
}
