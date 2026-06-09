import { Component } from '@angular/core';
import { Card } from '../card/card';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  imports: [Card],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  cardData: any[] = [{
      id: 1,
      title: "Vision",
       description: "To become an informative and visually rich platform that helps users understand different rose varieties,their beauty,and significance in nature and culture.",
       image: "https://plantsguru.com/cdn/shop/files/Rose_Baby_Pink.jpg?v=1758804477"
    },
      {
      id: 2,
      title: "Mission",
       description: "To present rose-related informations using modern UIcomponents like cards,hrids,and carousels for better understanding and user experience.",
       image: "https://cdn.britannica.com/99/96099-050-486AAD3A/tea-rose-garden-roses-plants-stem-flowers.jpg"
    },
    {
      id: 3,
      title: "Cultivation and care",
       description: "Roses need proper sunlight,pruning,and well-drained sil.Regular watering and protection grom pests help them bloom beautifully.",
       image: "https://hub.suttons.co.uk/wp-content/uploads/2023/12/white-rose-with-rosebuds.jpg",
    },
  
  ]}