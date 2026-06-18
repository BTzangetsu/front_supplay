import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DesignerService } from '../../services/designer.service';
import { Observable } from 'rxjs';
import { EntretienDocument } from '../../models/document.model';
import { EditorPage } from '../editor-page/editor-page';
import { MediaSidebar } from '../media-sidebar/media-sidebar';

@Component({
  selector: 'app-editor-workspace',
  standalone: true,
  imports: [CommonModule, EditorPage, MediaSidebar],
  templateUrl: './editor-workspace.html',
  styleUrl: './editor-workspace.scss'
})
export class EditorWorkspace implements OnInit {
  document$: Observable<EntretienDocument>;

  constructor(private designerService: DesignerService) {
    this.document$ = this.designerService.document$;
  }

  ngOnInit(): void {}

  // Méthode temporaire pour tester l'ajout d'un élément au clic
  ajouterTexteTest() {
    this.designerService.addElement(1, {
      id: 'txt_' + Date.now(),
      type: 'texte',
      page: 1,
      position: { x: 10, y: 10, w: 30, h: 10 },
      contenu: 'Nouveau texte',
      style: { fontSize: 12 }
    });
  }

  ajouterRadioGroupTest() {
    this.designerService.addElement(1, {
      id: 'rg_' + Date.now(),
      type: 'radio_group',
      style: { fontSize: 12, textColor: 'blue' },
      page: 1,
      position: { x: 10, y: 30, w: 30, h: 20 }, // J'ai augmenté la hauteur à 20 pour être sûr
      options: [
        { cle: 'opt1', libelle: 'Option 1' },
        { cle: 'opt2', libelle: 'Option 2' },
        { cle: 'opt3', libelle: 'Option 3' }
      ],
      mode: 'uni',
      valeursSelectionnees: []
    });
  }

  ajouterTableauTest() {
    this.designerService.addElement(1, {
      id: 'table_' + Date.now(),
      type: 'tableau_dynamique',
      page: 1,
      position: { x: 10, y: 55, w: 80, h: 30 },
      style: { borderColor: '#007bff', borderWidth: 2 },
      colonnes: [
        { cle: 'objectif', libelle: 'Objectif de l\'année', type: 'string' },
        { cle: 'note', libelle: 'Note (/5)', type: 'number' }
      ],
      lignes: [
        { objectif: 'Prendre en main l\'architecture du builder', note: 5 },
        { objectif: 'Ajouter du Drag & Drop fluide', note: 4 }
      ]
    });
  }

  // Ajoute une variable pour contrôler l'ouverture du sous-panneau Canva
  showMediaSidebar = false;

  // Méthode déclenchée quand on clique sur le bouton général "Ajouter Image"
  ouvrirSelectionImage(): void {
    this.showMediaSidebar = true;
  }

  // Méthode de création de l'élément à l'intérieur de la page
  ajouterImageDansDocument(media: any): void {
    const nouvelleImage: any = {
      id: 'img-' + Date.now(),
      type: 'image',
      page: 1, // À lier dynamiquement à ta page active
      position: { x: 20, y: 20, w: 200, h: 150 }, // Dimensions par défaut en pixels de référence
      style: { zIndex: 2 },
      mediaId: media.id, // ID immuable de la BDD
      libelle: media.libelle
    };

    // On envoie au DesignerService pour l'insérer dans le Store
    this.designerService.addElement(1, nouvelleImage); 
  }
}