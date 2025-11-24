import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { CreateUsuarioDto as CreateUsuarioDtoDominio } from '../../../../dominio/src/usuarios/dto/create-usuario.dto';

export class CreateUsuarioDto extends CreateUsuarioDtoDominio {
    @IsNotEmpty()
    @IsString()
    declare nombre: string;

    @IsNotEmpty()
    @IsString()
    declare apellido: string;

    @IsNotEmpty()
    @IsEmail()
    declare correo: string;

    @IsNotEmpty()
    @IsString()
    declare telefono: string;

    @IsNotEmpty()
    @IsString()
    declare tipoCamisa: string;

    @IsNotEmpty()
    @IsString()
    declare tallaCamisa: string;
}
