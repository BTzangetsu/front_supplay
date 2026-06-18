import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { EntretienDocument, DocumentElement, Page } from '../models/document.model';

@Injectable({
  providedIn: 'root'
})
export class DesignerService {
  // Document initial vide (A4 par défaut)
  private initialDocument: EntretienDocument = {
    version: 1,
    pages: [
      {
        numero: 1,
        format: 'A4',
        grille: { largeur: 100, hauteur: 140 },
        elements: []
      }
    ]
  };

  private documentSource = new BehaviorSubject<EntretienDocument>(this.initialDocument);
  // Observable que les composants vont écouter
  public document$: Observable<EntretienDocument> = this.documentSource.asObservable();

  constructor() {}

  // Récupérer la valeur actuelle du document sans s'abonner
  getDocumentCurrentValue(): EntretienDocument {
    return this.documentSource.getValue();
  }

  // Charger un document existant (ex: depuis l'API)
  loadDocument(doc: EntretienDocument): void {
    this.documentSource.next(doc);
  }

  // Mettre à jour un élément spécifique (position, contenu, etc.)
  updateElement(pageNumero: number, elementId: string, updatedFields: Partial<DocumentElement>): void {
    const currentDoc = this.getDocumentCurrentValue();
    
    const updatedPages = currentDoc.pages.map((page: Page) => {
      if (page.numero !== pageNumero) return page;

      const updatedElements = page.elements.map((el: DocumentElement) => {
        if (el.id !== elementId) return el;
        // Fusion de l'ancien élément avec les modifications
        return { ...el, ...updatedFields } as DocumentElement;
      });

      return { ...page, elements: updatedElements };
    });

    this.documentSource.next({ ...currentDoc, pages: updatedPages });
  }

  // Ajouter un nouvel élément sur une page
  addElement(pageNumero: number, newElement: DocumentElement): void {
    const currentDoc = this.getDocumentCurrentValue();

    const updatedPages = currentDoc.pages.map((page: Page) => {
      if (page.numero !== pageNumero) return page;
      return { ...page, elements: [...page.elements, newElement] };
    });

    this.documentSource.next({ ...currentDoc, pages: updatedPages });
  }

  // Gérer la sélection d'un élément (pour afficher la popover de modification)

  private selectedElementIdSource = new BehaviorSubject<string | null>(null);
  // Observable pour savoir en temps réel quel élément est sélectionné
  public selectedElementId$: Observable<string | null> = this.selectedElementIdSource.asObservable();

  // Sélectionner un élément
  selectElement(id: string | null): void {
    this.selectedElementIdSource.next(id);
  }

  getElementsByPage(pageNumero: number): DocumentElement[] {
    // On cherche la page dans le store (on s'aligne sur ta structure de stockage)
    const page = this.documentSource.getValue().pages.find(p => p.numero === pageNumero);
    return page ? page.elements : [];
  }

  // Supprimer un élément (utile pour la petite croix de la popover !)
  deleteElement(pageNumero: number, elementId: string): void {
    const currentDoc = this.getDocumentCurrentValue();
    
    const updatedPages = currentDoc.pages.map((page: Page) => {
      if (page.numero !== pageNumero) return page;
      // On filtre pour enlever l'élément supprimé
      return {
        ...page,
        elements: page.elements.filter(el => el.id !== elementId)
      };
    });

    // Si l'élément supprimé était sélectionné, on désélectionne
    if (this.selectedElementIdSource.getValue() === elementId) {
      this.selectElement(null);
    }

    this.documentSource.next({ ...currentDoc, pages: updatedPages });
  }
}