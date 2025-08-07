import {TypeCargaison} from "./TypeCargaison.ts";
import type {EtatCargaison} from "./EtatCargaison.ts";
import {EtatAvancement} from "./EtatAvancement.ts";
import type {Colis} from "../colis/Colis.ts";
import type {Coordonnee} from "./Coordonnee.ts";

export interface CargaisonInterface {
    id: number;
    numero: string;
    type: TypeCargaison;
    poidsMax: number;
    colis: Colis[];
    lieuDepart: Coordonnee;
    lieuArrivee: Coordonnee;
    etatAvancement: EtatAvancement;
    etatGlobal: EtatCargaison;
    distanceKm: number;
    prixTotal: number;
    dateDepart: Date;
    dateArrivee: Date;
}
