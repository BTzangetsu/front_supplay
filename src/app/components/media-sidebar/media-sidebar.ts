import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService, MediaItem } from '../../services/media.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-media-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media-sidebar.html',
  styleUrl: './media-sidebar.scss'
})
export class MediaSidebar {
  medias$: Observable<MediaItem[]>;
  @Output() close = new EventEmitter<void>();
  @Output() selectMedia = new EventEmitter<MediaItem>();

  constructor(private mediaService: MediaService) {
    this.medias$ = this.mediaService.medias$;
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.mediaService.uploadMedia(file);
    }
  }

  triggerSelect(media: MediaItem): void {
    this.selectMedia.emit(media);
  }
}