import { Component } from '@angular/core';

@Component({
  selector: 'app-our-story',
  imports: [],
  templateUrl: './our-story.html',
  styleUrl: './our-story.scss'
})
export class OurStory {
  storyEvents = [
    {
      date: 'June 2020',
      title: 'First Met',
      description: 'We met at a friend\'s summer garden party. A simple hello turned into hours of conversation under the fairy lights.',
      icon: '&#10024;'
    },
    {
      date: 'September 2020',
      title: 'First Date',
      description: 'Coffee at that little corner cafe turned into a walk through the park, and we knew something magical was beginning.',
      icon: '&#9749;'
    },
    {
      date: 'December 2022',
      title: 'Moved In Together',
      description: 'We found our cozy little home and made it ours, filling it with laughter, love, and way too many throw pillows.',
      icon: '&#127968;'
    },
    {
      date: 'February 2026',
      title: 'The Proposal',
      description: 'Under a sky full of stars at our favorite beach, James got down on one knee and asked the question that changed everything.',
      icon: '&#128141;'
    }
  ];
}
