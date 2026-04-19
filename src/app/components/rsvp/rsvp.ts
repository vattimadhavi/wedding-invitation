import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rsvp',
  imports: [FormsModule],
  templateUrl: './rsvp.html',
  styleUrl: './rsvp.scss'
})
export class Rsvp {
  submitted = false;

  formData = {
    name: '',
    email: '',
    attending: 'yes',
    guests: '2',
    message: ''
  };

  onSubmit() {
    this.submitted = true;
  }
}
