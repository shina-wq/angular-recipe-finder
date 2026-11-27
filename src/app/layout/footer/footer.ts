import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly socials = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com',
      icon: 'icon-instagram.svg',
      w: 23,
      h: 22,
    },
    { name: 'Bluesky', url: 'https://bsky.app', icon: 'icon-bluesky.svg', w: 26, h: 22 },
    { name: 'TikTok', url: 'https://www.tiktok.com', icon: 'icon-tiktok.svg', w: 20, h: 22 },
  ];
}
