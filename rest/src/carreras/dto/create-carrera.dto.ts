import { IsDateString, IsNotEmpty, IsString } from 'class-validator';
import { CreateCarreraDto as CreateCarreraDtoDominio } from '../../../../dominio/src/carreras/dto/create-carrera.dto';

export class CreateCarreraDto extends CreateCarreraDtoDominio {
    @IsNotEmpty()
    @IsString()
    declare tipoCarrera: string;

    @IsNotEmpty()
    @IsDateString()
    declare fechaInicio: Date;

    @IsNotEmpty()
    @IsDateString()
    declare fechaFinal: Date;
}
