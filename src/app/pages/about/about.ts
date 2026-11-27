import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { CtaBanner } from '../../shared/cta-banner/cta-banner';

interface Point {
  title: string;
  text: string;
}

@Component({
  selector: 'app-about',
  imports: [NgTemplateOutlet, CtaBanner],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly reasons: Point[] = [
    {
      title: 'Cut through the noise.',
      text: 'The internet is bursting with recipes, yet most busy cooks still default to take-away or packaged foods. We curate a tight collection of fool-proof dishes so you can skip the scrolling and start cooking.',
    },
    {
      title: 'Empower home kitchens.',
      text: 'When you control what goes into your meals, you control how you feel. Every recipe is built around unrefined ingredients and ready in about half an hour of active prep.',
    },
    {
      title: 'Make healthy look good.',
      text: 'High-resolution imagery shows you exactly what success looks like—because we eat with our eyes first, and confidence matters.',
    },
  ];

  readonly philosophy: Point[] = [
    {
      title: 'Whole ingredients first.',
      text: 'Fresh produce, grains, legumes, herbs, and quality fats form the backbone of every recipe.',
    },
    {
      title: 'Flavor without compromise.',
      text: 'Spices, citrus, and natural sweetness replace excess salt, sugar, and additives.',
    },
    {
      title: 'Respect for time.',
      text: 'Weeknight meals should slot into real schedules; weekend cooking can be leisurely but never wasteful.',
    },
    {
      title: 'Sustainable choices.',
      text: 'Short ingredient lists cut down on food waste and carbon footprint, while plant-forward dishes keep things planet-friendly.',
    },
  ];

  readonly hopes = [
    'Encourage family dinners and social cooking.',
    'Reduce reliance on single-use packaging and delivery waste.',
    'Spark curiosity about seasonal produce and local agriculture.',
  ];
}
