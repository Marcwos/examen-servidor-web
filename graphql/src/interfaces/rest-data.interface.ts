export interface RestCarrera {
  id: number;
  tipoCarrera: string;
  fechaInicio: string | Date;
  fechaFinal: string | Date;
}

export interface RestUsuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  tipoCamisa: string;
  tallaCamisa: string;
}

export interface RestInscripcion {
  id: number;
  usuarioId: number;
  carreraId: number;
  fechaInscripcion: string | Date;
  numeroDorsal: string;
  metodoPago?: string;
  estadoPago: string;
  usuario?: RestUsuario;
  carrera?: RestCarrera;
}

