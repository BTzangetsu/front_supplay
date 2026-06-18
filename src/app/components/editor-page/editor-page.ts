import { Component, Input, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Page, DocumentElement } from '../../models/document.model';
import { ElementTexte } from '../elements/element-texte/element-texte';
import { ElementRadioGroup } from '../elements/element-radio-group/element-radio-group';
import { ElementTableauDynamique } from '../elements/element-tableau-dynamique/element-tableau-dynamique';
import { ElementImage } from '../elements/element-image/element-image';
import { EditorToolbar } from '../editor-toolbar/editor-toolbar';
import { DesignerService } from '../../services/designer.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-editor-page',
  standalone: true,
  imports: [CommonModule, ElementTexte, ElementRadioGroup, ElementTableauDynamique, ElementImage, EditorToolbar],
  templateUrl: './editor-page.html',
  styleUrl: './editor-page.scss'
})
export class EditorPage {
  @Input() page!: Page;
  @ViewChild('gridContainer', { static: true }) gridContainer!: ElementRef;
  
  selectedElementId$: Observable<string | null>;
  
  private isDragging = false;
  private currentElement: DocumentElement | null = null;
  private currentHtmlElement: HTMLElement | null = null;

  private isResizing = false;
  private startElementWidthPx = 0;
  private startElementHeightPx = 0;
  
  // Variables de départ en pixels
  private startMouseX = 0;
  private startMouseY = 0;
  private startElementLeftPx = 0;
  private startElementTopPx = 0;

  constructor(private designerService: DesignerService) {
    this.selectedElementId$ = this.designerService.selectedElementId$;
  }

  onPageClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    // On vérifie si l'élément cliqué est le fond blanc ou la grille de repère
    const isClickOnHandledBackground = target.classList.contains('a4-page') || target.classList.contains('grid-container');

    if (isClickOnHandledBackground) {
      this.designerService.selectElement(null);
    }
  }

  startDrag(event: MouseEvent, element: DocumentElement): void {
    if (event.button !== 0) return; // Clic gauche uniquement
    
    event.stopPropagation();
    event.preventDefault();
    
    this.designerService.selectElement(element.id);

    this.isDragging = true;
    this.currentElement = element;
    
    // On récupère l'élément HTML ciblé (le conteneur absolute-element)
    this.currentHtmlElement = (event.target as HTMLElement).closest('.absolute-element') as HTMLElement;
    
    if (!this.currentHtmlElement) return;

    // Enregistrer les positions initiales en PIXELS
    this.startMouseX = event.clientX;
    this.startMouseY = event.clientY;
    this.startElementLeftPx = this.currentHtmlElement.offsetLeft;
    this.startElementTopPx = this.currentHtmlElement.offsetTop;

    window.addEventListener('mousemove', this.onDragMove);
    window.addEventListener('mouseup', this.onDragMouseUp);
  }

  private onDragMove = (event: MouseEvent): void => {
    if (!this.isDragging || !this.currentHtmlElement) return;

    // Calcul du déplacement en pixels
    const deltaX = event.clientX - this.startMouseX;
    const deltaY = event.clientY - this.startMouseY;

    // Nouvelle position en pixels
    let newLeftPx = this.startElementLeftPx + deltaX;
    let newTopPx = this.startElementTopPx + deltaY;

    // Limites de sécurité en pixels pour ne pas sortir de la grille
    const rect = this.gridContainer.nativeElement.getBoundingClientRect();
    const maxLeftPx = rect.width - this.currentHtmlElement.offsetWidth;
    const maxTopPx = rect.height - this.currentHtmlElement.offsetHeight;

    newLeftPx = Math.max(0, Math.min(maxLeftPx, newLeftPx));
    newTopPx = Math.max(0, Math.min(maxTopPx, newTopPx));

    // MODIFICATION DIRECTE DU DOM (Pas de re-rendu Angular, fluidité 100%)
    this.currentHtmlElement.style.left = `${newLeftPx}px`;
    this.currentHtmlElement.style.top = `${newTopPx}px`;
  };

    private onDragMouseUp = (): void => {
      if (this.isDragging && this.currentElement && this.currentHtmlElement) {
        const rect = this.gridContainer.nativeElement.getBoundingClientRect();
        
        const finalLeftPx = this.currentHtmlElement.offsetLeft;
        const finalTopPx = this.currentHtmlElement.offsetTop;

        // CORRECTION : On convertit les pixels de l'écran par rapport à notre base 794x1123
        let finalXGrid = (finalLeftPx / rect.width) * 794;
        let finalYGrid = (finalTopPx / rect.height) * 1123;

        finalXGrid = Math.round(finalXGrid);
        finalYGrid = Math.round(finalYGrid);

        this.designerService.updateElement(this.page.numero, this.currentElement.id, {
          position: { ...this.currentElement.position, x: finalXGrid, y: finalYGrid }
        });
      }

      this.isDragging = false;
      this.currentElement = null;
      this.currentHtmlElement = null;
      
      window.removeEventListener('mousemove', this.onDragMove);
      window.removeEventListener('mouseup', this.onDragMouseUp);
    };

  // Initialisation du Resize
  startResize(event: MouseEvent, element: DocumentElement): void {
    if (event.button !== 0) return; // Clic gauche uniquement
    
    event.stopPropagation();
    event.preventDefault(); // Évite les bugs de sélection de texte

    this.isResizing = true;
    this.currentElement = element;
    
    // On récupère le conteneur parent (.absolute-element)
    this.currentHtmlElement = (event.target as HTMLElement).closest('.absolute-element') as HTMLElement;
    
    if (!this.currentHtmlElement) return;

    // Dimensions et souris au moment du clic
    this.startMouseX = event.clientX;
    this.startMouseY = event.clientY;
    this.startElementWidthPx = this.currentHtmlElement.offsetWidth;
    this.startElementHeightPx = this.currentHtmlElement.offsetHeight;

    window.addEventListener('mousemove', this.onResizeMove);
    window.addEventListener('mouseup', this.onResizeMouseUp);
  }

  // Calcul pendant le mouvement de la souris
  private onResizeMove = (event: MouseEvent): void => {
    if (!this.isResizing || !this.currentHtmlElement || !this.currentElement) return;

    // Calcul de l'écart (delta) de la souris
    const deltaX = event.clientX - this.startMouseX;
    const deltaY = event.clientY - this.startMouseY;

    // Nouvelle taille théorique en pixels
    let newWidthPx = this.startElementWidthPx + deltaX;
    let newHeightPx = this.startElementHeightPx + deltaY;

    // Sécurité : taille minimale pour ne pas faire disparaître le bloc (ex: 20px)
    const minSizePx = 20;
    newWidthPx = Math.max(minSizePx, newWidthPx);
    newHeightPx = Math.max(minSizePx, newHeightPx);

    // Sécurité : ne pas dépasser la largeur restante de la feuille A4
    const rect = this.gridContainer.nativeElement.getBoundingClientRect();
    const maxWidthPx = rect.width - this.currentHtmlElement.offsetLeft;
    const maxHeightPx = rect.height - this.currentHtmlElement.offsetTop;

    newWidthPx = Math.min(maxWidthPx, newWidthPx);
    newHeightPx = Math.min(maxHeightPx, newHeightPx);

    // MODIFICATION DIRECTE DU DOM (Fluidité maximale à l'écran)
    this.currentHtmlElement.style.width = `${newWidthPx}px`;
    this.currentHtmlElement.style.height = `${newHeightPx}px`;
  };

    private onResizeMouseUp = (): void => {
      if (this.isResizing && this.currentElement && this.currentHtmlElement) {
        const rect = this.gridContainer.nativeElement.getBoundingClientRect();
        
        const finalWidthPx = this.currentHtmlElement.offsetWidth;
        const finalHeightPx = this.currentHtmlElement.offsetHeight;

        // CORRECTION : On convertit la taille de l'écran par rapport à notre base 794x1123
        let finalWGrid = (finalWidthPx / rect.width) * 794;
        let finalHGrid = (finalHeightPx / rect.height) * 1123;

        finalWGrid = Math.round(finalWGrid);
        finalHGrid = Math.round(finalHGrid);

        this.designerService.updateElement(this.page.numero, this.currentElement.id, {
          position: { 
            ...this.currentElement.position, 
            w: finalWGrid, 
            h: finalHGrid 
          }
        });
      }

      this.isResizing = false;
      this.currentElement = null;
      this.currentHtmlElement = null;
      
      window.removeEventListener('mousemove', this.onResizeMove);
      window.removeEventListener('mouseup', this.onResizeMouseUp);
    };

// On remplace la division par page.grille par la taille fixe de référence de ta feuille A4 (ex: 794 x 1123)
  getXPercent(x: number): string { return `${(x / 794) * 100}%`; }
  getYPercent(y: number): string { return `${(y / 1123) * 100}%`; }
  getWPercent(w: number): string { return `${(w / 794) * 100}%`; }
  getHPercent(h: number): string { return `${(h / 1123) * 100}%`; }
}