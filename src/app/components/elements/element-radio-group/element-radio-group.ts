import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RadioGroupElement } from '../../../models/document.model';

@Component({
  selector: 'app-element-radio-group',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './element-radio-group.html',
  styleUrl: './element-radio-group.scss'
})
export class ElementRadioGroup {
  @Input() element!: RadioGroupElement;

  // Vérifie si une option est cochée
  isOptionSelected(cle: string): boolean {
    return this.element.valeursSelectionnees.includes(cle);
  }

  getStyles(): Record<string, string | undefined> {
    const s = this.element.style;
    return {
      'font-size': s.fontSize ? `${s.fontSize}px` : '14px',
      'font-weight': s.bold ? 'bold' : 'normal',
      'color': s.textColor || '#000000'
    };
  }
}