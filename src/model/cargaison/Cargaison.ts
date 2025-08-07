import type { CargaisonInterface } from "./CargaisonInterface.ts";
import type {CalculatorInterface} from "./CalculatorInterface.ts";
import type {Colis} from "../colis/Colis.ts";

export abstract class Cargaison implements CalculatorInterface{
    constructor(protected cargo: CargaisonInterface) {}

    // === Getters ===
    getId = () => this.cargo.id;
    getNumero = () => this.cargo.numero;
    getType = () => this.cargo.type;
    getPoidsMax = () => this.cargo.poidsMax;
    getColis = () => this.cargo.colis;
    getLieuDepart = () => this.cargo.lieuDepart;
    getLieuArrivee = () => this.cargo.lieuArrivee;
    getEtatAvancement = () => this.cargo.etatAvancement;
    getEtatGlobal = () => this.cargo.etatGlobal;
    getDistanceKm = () => this.cargo.distanceKm;
    getPrixTotal = () => this.cargo.prixTotal;
    getDateDepart = () => this.cargo.dateDepart;
    getDateArrivee = () => this.cargo.dateArrivee;

    // === Setters ===
    setNumero = (numero: string) => {
        this.cargo.numero = numero;
    };

    setType = (type: CargaisonInterface["type"]) => {
        this.cargo.type = type;
    };

    setPoidsMax = (poids: number) => {
        this.cargo.poidsMax = poids;
    };

    setColis = (colis: CargaisonInterface["colis"]) => {
        this.cargo.colis = colis;
    };

    addColis = (colis: CargaisonInterface["colis"][0]) => {
        this.cargo.colis.push(colis);
    };

    setLieuDepart = (lieu: CargaisonInterface["lieuDepart"]) => {
        this.cargo.lieuDepart = lieu;
    };

    setLieuArrivee = (lieu: CargaisonInterface["lieuArrivee"]) => {
        this.cargo.lieuArrivee = lieu;
    };

    setEtatAvancement = (etat: CargaisonInterface["etatAvancement"]) => {
        this.cargo.etatAvancement = etat;
    };

    setEtatGlobal = (etat: CargaisonInterface["etatGlobal"]) => {
        this.cargo.etatGlobal = etat;
    };

    setDistanceKm = (distance: number) => {
        this.cargo.distanceKm = distance;
    };

    setPrixTotal = (prix: number) => {
        this.cargo.prixTotal = prix;
    };

    setDateDepart = (date: Date) => {
        this.cargo.dateDepart = date;
    };

    setDateArrivee = (date: Date) => {
        this.cargo.dateArrivee = date;
    };

    abstract calculerFrais<T extends Colis>(colis: T): number;

    abstract nombreProduit(): number;

    abstract sommeTotale<T extends Cargaison>(cargo: T): number;
}
