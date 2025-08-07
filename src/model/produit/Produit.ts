import type {ProduitInfoInterface} from "./ProduitInfoInterface.ts";

export abstract class Produit implements ProduitInfoInterface{
    constructor(protected  id : number,protected libelle : string,protected poids :number) {
    }

    getId = () => this.libelle;
    getLibelle = () => this.libelle;
    getPoids = () => this.poids;

    setLibelle = (libelle : string) => {
        this.libelle = libelle;
    }
    setPoids = (poids : number) => {
        this.poids = poids;
    }

    abstract info(): string;
}