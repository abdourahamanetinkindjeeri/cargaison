import {Produit} from "../produit/Produit";
import type {Tonicite} from "./Tonicite";

export class Chimique extends Produit {
    private tonicite: Tonicite;

    constructor(protected  id : number,protected libelle : string,protected poids :number, tonicite: Tonicite) {
        super(id,libelle,poids);
        this.tonicite = tonicite;
    }

    getTonicite = (): Tonicite => {
        return this.tonicite;
    };

    override info(): string {
        return `Produit chimique : ${this.libelle}, poids ${this.poids} kg, tonicité ${this.tonicite}/10.`;
    }
}
