import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity('usuarios')
export class Usuario {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column()
    apellido: string;

    @Column({ unique: true })
    correo: string;

    @Column()
    telefono: string;

    @Column()
    tipoCamisa: string;

    @Column()
    tallaCamisa: string;
}
