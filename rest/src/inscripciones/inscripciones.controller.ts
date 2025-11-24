import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InscripcionesService } from './inscripciones.service';
import { CreateInscripcionDto } from './dto/create-inscripcione.dto';
import { UpdateInscripcionDto } from './dto/update-inscripcione.dto';

@Controller('inscripciones')
export class InscripcionesController {
  constructor(private readonly inscripcionesService: InscripcionesService) {}

  @Post()
  create(@Body() createInscripcionDto: CreateInscripcionDto) {
    return this.inscripcionesService.create(createInscripcionDto);
  }

  @Get()
  findAll() {
    return this.inscripcionesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inscripcionesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInscripcionDto: UpdateInscripcionDto) {
    return this.inscripcionesService.update(+id, updateInscripcionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inscripcionesService.remove(+id);
  }

  @Get('usuario/:usuarioId')
  findByUsuario(@Param('usuarioId') usuarioId: string) {
    return this.inscripcionesService.findByUsuario(+usuarioId);
  }

  @Get('carrera/:carreraId')
  findByCarrera(@Param('carreraId') carreraId: string) {
    return this.inscripcionesService.findByCarrera(+carreraId);
  }

  @Patch(':id/estado-pago')
  cambiarEstadoPago(
    @Param('id') id: string,
    @Body() body: { estadoPago: string },
  ) {
    return this.inscripcionesService.cambiarEstadoPago(+id, body.estadoPago);
  }
}
