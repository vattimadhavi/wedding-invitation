import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery {
  photos = [
    {
      caption: 'Our First Dance',
      icon: '&#128131;',
      size: 'large',
      gradient: 'linear-gradient(135deg, #F8E0DC 0%, #E8C9C0 100%)'
    },
    {
      caption: 'Beach Sunset',
      icon: '&#127773;',
      size: 'normal',
      gradient: 'linear-gradient(135deg, #FDF2F0 0%, #F0D5CF 100%)'
    },
    {
      caption: 'Coffee Date',
      icon: '&#9749;',
      size: 'normal',
      gradient: 'linear-gradient(135deg, #F5E6E0 0%, #E8D0C8 100%)'
    },
    {
      caption: 'Garden Walk',
      icon: '&#127803;',
      size: 'normal',
      gradient: 'linear-gradient(135deg, #FAE8E4 0%, #EDCFC8 100%)'
    },
    {
      caption: 'The Proposal',
      icon: '&#128141;',
      size: 'normal',
      gradient: 'linear-gradient(135deg, #F2E0DC 0%, #E0C4BC 100%)'
    }
  ];
}
