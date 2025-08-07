import  {Cargaison} from "./Cargaison";
import  {Colis} from "../colis/Colis";

export interface CalculatorInterface {
    calculerFrais<T extends Colis>(colis: T): number;
    sommeTotale<T extends Cargaison>(cargo: T): number;
    nombreProduit(): number;
}