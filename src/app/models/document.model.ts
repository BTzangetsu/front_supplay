export interface Position {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Style {
  fontFamily?: string;
  fontSize?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  textColor?: string;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  zIndex?: number; // <-- On ajoute ça ici
}

export interface ElementBase {
  id: string;
  type: 'texte' | 'radio_group' | 'tableau_dynamique' | 'image';
  page: number;
  position: Position;
  style: Style;
}

export interface TexteElement extends ElementBase {
  type: 'texte';
  contenu: string;
}

export interface RadioOption {
  cle: string;
  libelle: string;
}

export interface RadioGroupElement extends ElementBase {
  type: 'radio_group';
  mode: 'uni' | 'multi'; // 'uni' = radio (1 choix max), 'multi' = checkbox (0 à plusieurs)
  valeursSelectionnees: string[];
  options: RadioOption[];
}

export interface ColonneTableau {
  cle: string;
  libelle: string;
  type: 'string' | 'number' | 'radio_group'; // Retrait du boolean
}

export interface TableauDynamiqueElement extends ElementBase {
  type: 'tableau_dynamique';
  colonnes: ColonneTableau[];
  lignes: any[]; 
}

export interface ImageElement extends ElementBase {
  type: 'image';
  mediaId: string; // L'ID unique stocké dans ta BDD (ex: clé primaire UUID ou auto-incrément)
  libelle: string; // Le nom du fichier (ex: "logo_entreprise.png")
}

export type DocumentElement = TexteElement | RadioGroupElement | TableauDynamiqueElement | ImageElement;

export interface Page {
  numero: number;
  format: string;
  grille: {
    largeur: number;
    hauteur: number;
  };
  elements: DocumentElement[];
}

export interface EntretienDocument {
  version: number;
  pages: Page[];
}