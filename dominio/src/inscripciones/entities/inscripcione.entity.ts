import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { Usuario } from "../../usuarios/entities/usuario.entity";
import { Carrera } from "../../carreras/entities/carrera.entity";

@Entity('inscripciones')
export class Inscripcion {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    usuarioId: number;

    @Column()
    carreraId: number;

    @Column()
    fechaInscripcion: Date;

    @Column()
    numeroDorsal: string;

    @Column({ nullable: true })
    metodoPago?: string;

    @Column({ default: 'pendiente' })
    estadoPago: string;

    @ManyToOne(() => Usuario)
    @JoinColumn({ name: 'usuarioId' })
    usuario: Usuario;

    @ManyToOne(() => Carrera)
    @JoinColumn({ name: 'carreraId' })
    carrera: Carrera;
}
