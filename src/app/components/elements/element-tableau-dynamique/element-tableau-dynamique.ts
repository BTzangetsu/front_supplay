import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableauDynamiqueElement } from '../../../models/document.model';

@Component({
  selector: 'app-element-tableau-dynamique',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './element-tableau-dynamique.html',
  styleUrl: './element-tableau-dynamique.scss'
})
export class ElementTableauDynamique {
  @Input() element!: TableauDynamiqueElement;

  getStyles(): Record<string, string | undefined> {
    const s = this.element.style;
    return {
      'border': `${s.borderWidth || 1}px solid ${s.borderColor || '#cccccc'}`,
      'font-size': s.fontSize ? `${s.fontSize}px` : '13px',
      'font-weight': s.bold ? 'bold' : 'normal'
    };
  }
}