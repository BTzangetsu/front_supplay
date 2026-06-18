import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImageElement } from '../../../models/document.model';
import { MediaService } from '../../../services/media.service';

@Component({
  selector: 'app-element-image',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="image-render-container">
      <img [src]="mediaUrl" [alt]="element.libelle">
    </div>
  `,
  styles: [`
    .image-render-container {
      width: 100%;
      height: 100%;
      overflow: hidden;
    }
    img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: fill; /* Remplit la boîte absolute redimensionnée */
      -webkit-user-drag: none;
    }
  `]
})
export class ElementImage {
  @Input() element!: ImageElement;

  constructor(private mediaService: MediaService) {}

  get mediaUrl(): string {
    return this.mediaService.getMediaUrl(this.element.mediaId);
  }
}