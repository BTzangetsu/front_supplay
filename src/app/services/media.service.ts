import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface MediaItem {
  id: string;
  libelle: string;
  url: string; // L'URL locale (ou API) pour l'afficher dans le builder
}

@Injectable({
  providedIn: 'root'
})
export class MediaService {
  // Liste des images disponibles en BDD (Mock initial)
  private initialMedia: MediaItem[] = [
    { id: 'img-db-1', libelle: 'Logo Supplay', url: 'https://picsum.photos/id/10/300/200' },
    { id: 'img-db-2', libelle: 'Bannière En-tête', url: 'https://picsum.photos/id/20/400/100' },
    { id: 'img-db-3', libelle: 'Signature Directeur', url: 'https://picsum.photos/id/30/200/100' }
  ];

  private mediaList$ = new BehaviorSubject<MediaItem[]>(this.initialMedia);

  get medias$(): Observable<MediaItem[]> {
    return this.mediaList$.asObservable();
  }

  // Simulation d'un upload en BDD (Convertit le fichier en URL locale temporaire)
  uploadMedia(file: File): void {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const newMedia: MediaItem = {
        id: 'img-db-' + (this.mediaList$.value.length + 1), // Génération d'un ID BDD fictif
        libelle: file.name,
        url: e.target.result // Contenu Base64 ou URL d'objet pour le front
      };
      
      this.mediaList$.next([...this.mediaList$.value, newMedia]);
    };
    reader.readAsDataURL(file);
  }

  // Permet au composant d'affichage de retrouver l'URL à partir du mediaId stocké dans le JSON
  getMediaUrl(mediaId: string): string {
    const item = this.mediaList$.value.find(m => m.id === mediaId);
    return item ? item.url : 'https://placehold.co/300?text=Image+introuvable';
  }
}