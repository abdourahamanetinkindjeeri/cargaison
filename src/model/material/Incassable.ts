import {Produit} from "../produit/Produit";

export class Incassable  extends  Produit{

    override info(): string {
        return `Matériel incassable : ${this.libelle}, poids ${this.poids} kg.`;
    }
}