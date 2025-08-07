import type { CalcalatorPoidsColisInterface } from "./CalcalatorPoidsColisInterface";
import  { Produit } from "../produit/Produit";
import  {Destinataire} from "../destinataire/Destinataire";
import  {Expediteur} from "../client/Expediteur";


export class Colis implements CalcalatorPoidsColisInterface {
    private id: number;
    private code: string | number;
    private produits: Produit[] = [];
    private destinateur: Destinataire;
    private expediteur: Expediteur;

    constructor(
        id: number,
        code: string | number,
        produits: Produit[],
        destinateur: Destinataire,
        expediteur: Expediteur
    ) {
        this.id = id;
        this.code = code;
        this.produits = produits;
        this.destinateur = destinateur;
        this.expediteur = expediteur;
    }

    calculerPoidTotalProduit(produits: Produit[]): number {
        return produits.reduce((total, produit) => total + produit.getPoids(), 0);
    }

    getId(): number {
        return this.id;
    }

    getCode(): string | number {
        return this.code;
    }

    getProduits(): Produit[] {
        return this.produits;
    }

    getDestinateur(): Destinataire {
        return this.destinateur;
    }

    getExpediteur(): Expediteur {
        return this.expediteur;
    }

    // Setters
    setId(id: number): void {
        this.id = id;
    }

    setCode(code: string | number): void {
        this.code = code;
    }

    setProduits(produits: Produit[]): void {
        this.produits = produits;
    }

    setDestinateur(dest: Destinataire): void {
        this.destinateur = dest;
    }

    setExpediteur(exp: Expediteur): void {
        this.expediteur = exp;
    }

}
