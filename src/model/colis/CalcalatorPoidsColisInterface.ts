import type {Produit} from "../produit/Produit.ts";

export interface CalcalatorPoidsColisInterface {
    calculerPoidTotalProduit(produits : Produit[]) : number;
}