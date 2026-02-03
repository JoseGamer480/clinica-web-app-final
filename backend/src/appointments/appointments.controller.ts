import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { UserRole } from 'src/users/entities/user.entity';

@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Roles(UserRole.admin, UserRole.paciente)
  @Post()
  async create(
    @Body() createAppointmentDto: CreateAppointmentDto,
    @Req() req: any,
  ) {
    return this.appointmentsService.create(createAppointmentDto, req.user);
  }

  @Roles(UserRole.admin, UserRole.medico, UserRole.paciente)
  @Get()
  async findAll(
    @Query('view') view: string,
    @Query('date') date: string,
    @Req() req: any,
  ) {
    return this.appointmentsService.findAll({ view, date }, req.user);
  }

  @Roles(UserRole.admin, UserRole.medico, UserRole.paciente)
  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: any) {
    return this.appointmentsService.findOne(+id, req.user);
  }

  @Roles(UserRole.admin, UserRole.medico)
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
    @Req() req: any,
  ) {
    return this.appointmentsService.update(+id, updateAppointmentDto, req.user);
  }

  @Roles(UserRole.admin, UserRole.medico)
  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: any) {
    return this.appointmentsService.remove(+id, req.user);
  }
}
