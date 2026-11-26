export type TypeLogement ='appartement'|'maison'|'studio';

export interface Logement { id: number ; titre : string; type: String; ville : String; quartier: String; prixMensuel:number; surface:number; chambres: number; meuble: boolean ; disponible: boolean ; photoUrl: String;}
