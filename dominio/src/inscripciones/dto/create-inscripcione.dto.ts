export class CreateInscripcionDto {
    usuarioId: number;
    carreraId: number;
    fechaInscripcion: Date;
    numeroDorsal: string;
    metodoPago?: string;
    estadoPago: string;
}
