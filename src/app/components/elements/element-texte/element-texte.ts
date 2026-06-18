import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TexteElement } from '../../../models/document.model';

@Component({
  selector: 'app-element-texte',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './element-texte.html',
  styleUrl: './element-texte.scss'
})
export class ElementTexte {
  @Input() element!: TexteElement;

  // Génère dynamiquement l'objet de style CSS à partir du JSON
  getStyles(): Record<string, string | undefined> {
    const s = this.element.style;
    return {
      'font-family': s.fontFamily || 'Inter, sans-serif',
      'font-size': s.fontSize ? `${s.fontSize}px` : '14px',
      'font-weight': s.bold ? 'bold' : 'normal',
      'font-style': s.italic ? 'italic' : 'normal',
      'text-decoration': s.underline ? 'underline' : 'none',
      'color': s.textColor || '#000000',
      'background-color': s.backgroundColor || 'transparent'
    };
  }
}