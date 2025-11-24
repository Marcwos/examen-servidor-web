import { Usuario } from "../../usuarios/entities/usuario.entity";
import { Carrera } from "../../carreras/entities/carrera.entity";
export declare class Inscripcion {
    id: number;
    usuarioId: number;
    carreraId: number;
    fechaInscripcion: Date;
    numeroDorsal: string;
    metodoPago?: string;
    estadoPago: string;
    usuario: Usuario;
    carrera: Carrera;
}
