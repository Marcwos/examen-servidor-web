import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity('carreras')
export class Carrera {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    tipoCarrera: string;

    @Column()
    fechaInicio: Date;

    @Column()
    fechaFinal: Date;
}
