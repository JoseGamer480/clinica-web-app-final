import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ExpertsService } from './experts.service';
import { CreateExpertDto } from './dto/create-expert.dto';
import { UpdateExpertDto } from './dto/update-expert.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { UserRole } from 'src/users/entities/user.entity';

@Controller('experts')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ExpertsController {
  constructor(private readonly expertsService: ExpertsService) {}

  @Roles(UserRole.admin)
  @Post()
  async create(@Body() createExpertDto: CreateExpertDto) {
    return this.expertsService.create(createExpertDto);
  }

  @Roles(UserRole.admin, UserRole.medico, UserRole.paciente)
  @Get()
  async findAll() {
    return this.expertsService.findAll();
  }

  @Roles(UserRole.admin, UserRole.medico, UserRole.paciente)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.expertsService.findOne(+id);
  }

  @Roles(UserRole.admin)
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateExpertDto: UpdateExpertDto,
  ) {
    return this.expertsService.update(+id, updateExpertDto);
  }

  @Roles(UserRole.admin)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.expertsService.remove(+id);
  }
}
