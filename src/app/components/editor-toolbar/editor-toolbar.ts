import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentElement } from '../../models/document.model';
import { DesignerService } from '../../services/designer.service';

@Component({
  selector: 'app-editor-toolbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './editor-toolbar.html',
  styleUrl: './editor-toolbar.scss'
})
export class EditorToolbar {
  @Input() element!: DocumentElement;

  constructor(private designerService: DesignerService) {}

  get fontSize(): number {
    return this.element.style?.fontSize || 14;
  }

  // Se déclenche uniquement quand on valide (Entrée ou perte de focus de l'input)
  onFontSizeInputChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const newSize = parseInt(input.value, 10);
    
    if (!isNaN(newSize) && newSize > 0) {
      this.updateFontSize(newSize);
    }
  }

  // Pour les boutons + et - (mise à jour immédiate au clic)
  adjustFontSize(amount: number): void {
    this.updateFontSize(this.fontSize + amount);
  }

  updateFontSize(newSize: number): void {
    this.designerService.updateElement(this.element.page, this.element.id, {
      style: { ...this.element.style, fontSize: newSize }
    });
  }

  toggleBold(): void {
    this.designerService.updateElement(this.element.page, this.element.id, {
      style: { ...this.element.style, bold: !this.element.style?.bold }
    });
  }

  deleteMe(event: MouseEvent): void {
    event.stopPropagation();
    this.designerService.deleteElement(this.element.page, this.element.id);
  }

  // ==========================================
  // GESTION DES PROFONDEURS (Z-INDEX)
  // ==========================================

  private getActualZIndex(): number {
    return this.element.style?.zIndex ?? 1;
  }

  // Envoie l'élément tout en haut (Premier plan)
  brighter(): void {
    const allElements = this.designerService.getElementsByPage(this.element.page);
    const maxZ = allElements.reduce((max, el) => Math.max(max, el.style?.zIndex ?? 1), 1);
    this.updateZIndex(maxZ + 1);
  }

  // Monte l'élément d'un niveau (Avancer)
  up(): void {
    this.updateZIndex(this.getActualZIndex() + 1);
  }

  // Descend l'élément d'un niveau (Reculer)
  down(): void {
    const currentZ = this.getActualZIndex();
    this.updateZIndex(currentZ > 1 ? currentZ - 1 : 1);
  }

  // Envoie l'élément tout en bas (Arrière-plan - juste au-dessus du fond)
  darker(): void {
    const allElements = this.designerService.getElementsByPage(this.element.page);
    const minZ = allElements.reduce((min, el) => Math.min(min, el.style?.zIndex ?? 1), 1);
    this.updateZIndex(minZ > 1 ? minZ - 1 : 1);
  }

  private updateZIndex(newZIndex: number): void {
    this.designerService.updateElement(this.element.page, this.element.id, {
      style: {
        ...this.element.style,
        zIndex: newZIndex
      }
    });
  }
}