import { IsDateString, IsInt, IsNotEmpty, IsOptional, IsString, IsIn } from 'class-validator';
import { CreateInscripcionDto as CreateInscripcionDtoDominio } from '../../../../dominio/src/inscripciones/dto/create-inscripcione.dto';

export class CreateInscripcionDto extends CreateInscripcionDtoDominio {
    @IsNotEmpty()
    @IsInt()
    declare usuarioId: number;

    @IsNotEmpty()
    @IsInt()
    declare carreraId: number;

    @IsNotEmpty()
    @IsDateString()
    declare fechaInscripcion: Date;

    @IsNotEmpty()
    @IsString()
    declare numeroDorsal: string;

    @IsOptional()
    @IsString()
    declare metodoPago?: string;

    @IsNotEmpty()
    @IsString()
    @IsIn(['pagado', 'pendiente', 'cancelado'])
    declare estadoPago: string;
}
