import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Service } from './entities/service.entity';
import { EntityManager, Repository } from 'typeorm';

@Injectable()
export class ServicesService implements OnModuleInit {
  constructor(
    @InjectRepository(Service)
    private readonly servicesRepository: Repository<Service>,
    private readonly entityManager: EntityManager,
  ) {}

  async onModuleInit() {
    await this.ensureDefaultServices();
  }

  private async ensureDefaultServices() {
    const count = await this.servicesRepository.count();
    if (count > 0) {
      return;
    }
    const defaults = [
      { name: 'Medicina General', color: '6B7280', duration: 30 },
      { name: 'Pediatría', color: '3B82F6', duration: 30 },
      { name: 'Cardiología', color: 'EF4444', duration: 30 },
      { name: 'Dermatología', color: '10B981', duration: 30 },
      { name: 'Ginecología', color: 'F59E0B', duration: 30 },
      { name: 'Odontología', color: '8B5CF6', duration: 30 },
    ];
    const items = defaults.map((d) => this.servicesRepository.create(d));
    await this.servicesRepository.save(items);
  }
  async create(createServiceDto: CreateServiceDto) {
    const item = new Service({
      ...createServiceDto,
    });

    return this.entityManager.save(item);
  }

  async findAll() {
    return this.servicesRepository.find();
  }

  async findOne(id: number) {
    return this.servicesRepository.findOneBy({ id });
  }

  async update(id: number, updateServiceDto: UpdateServiceDto) {
    const item = await this.servicesRepository.findOneBy({ id });
    item.name = updateServiceDto.name;
    item.color = updateServiceDto.color;
    item.duration = updateServiceDto.duration;
    await this.entityManager.save(item);
  }

  async remove(id: number) {
    this.servicesRepository.delete(id);
  }
}
