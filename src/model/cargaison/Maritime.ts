// import {Cargaison} from "./Cargaison.ts";
// import type {Produit} from "../produit/Produit.ts";
// import {Alimentaire} from "./Alimentaire.ts";
// import {Chimique} from "../material/Chimique.ts";
// import {Fragile} from "../material/Fragile.ts";
// import {Incassable} from "../material/Incassable.ts";
// import type {Colis} from "../colis/Colis.ts";
//
// export class Maritine extends Cargaison {
//     override calculerFrais<T extends Colis>(colis: T): number {
//
//         const priceAlimentaire = 90;
//         const priceMaterial = 400;
//         const priceChimique = 500;
//         colis.calculerPoidTotalProduit(colis.getProduits())
//         let frais = 0;
//         // if (produit instanceof Alimentaire) {
//         //     frais = 5000;
//         //     return produit.getPoids() * this.cargo.distanceKm * priceAlimentaire + frais;
//         // }
//         //
//         // if (produit instanceof Chimique) {
//         //     frais = 10000;
//         //
//         //     return produit.getPoids() * this.cargo.distanceKm * priceChimique + frais;
//         // }
//         //
//         // if (produit instanceof Fragile || produit instanceof Incassable) {
//         //     return produit.getPoids() * this.cargo.distanceKm * priceMaterial;
//         // }
//
//
//
//         throw new Error("Type de produit non pris en charge");
//     }
//
//     override sommeTotale(): number {
//         return this.cargo.colis.reduce(
//             (total, produit) => total + this.calculerFrais(produit),
//             0
//         );
//     }
//
//     override nombreProduit(): number {
//         return this.produits.length;
//     }
//
//     //   override sommeTotale<T extends Cargaison>(cargo: T): number {
//     //     let somme = 0;
//     //     this.produits.forEach((produit) => {
//     //       somme += this.calculerFrais(produit);
//     //     });
//
//     //     return somme;
//     //   }
// }
