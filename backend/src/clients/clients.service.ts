import { ForbiddenException, Injectable } from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { Client } from './entities/client.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { User, UserRole } from 'src/users/entities/user.entity';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
    private readonly entityManager: EntityManager,
  ) {}
  async create(createClientDto: CreateClientDto) {
    const item = new Client({
      ...createClientDto,
    });

    return this.entityManager.save(item);
  }

  async findAll(user: User) {
    if (user.role === UserRole.admin) {
      return this.clientRepository.find();
    }
    if (user.role === UserRole.medico) {
      if (!user.expertId) {
        return [];
      }
      return this.clientRepository
        .createQueryBuilder('client')
        .innerJoin(
          'client.appointments',
          'appointment',
          'appointment.expertId = :expertId',
          { expertId: user.expertId },
        )
        .getMany();
    }
    if (user.role === UserRole.paciente) {
      if (!user.clientId) {
        return [];
      }
      return this.clientRepository.findBy({ id: user.clientId });
    }
    throw new ForbiddenException();
  }

  async findOne(id: number, user: User) {
    if (user.role === UserRole.admin) {
      return this.clientRepository.findOneBy({ id });
    }
    if (user.role === UserRole.medico) {
      if (!user.expertId) {
        return null;
      }
      return this.clientRepository
        .createQueryBuilder('client')
        .innerJoin(
          'client.appointments',
          'appointment',
          'appointment.expertId = :expertId',
          { expertId: user.expertId },
        )
        .andWhere('client.id = :id', { id })
        .getOne();
    }
    if (user.role === UserRole.paciente) {
      if (!user.clientId || user.clientId !== id) {
        throw new ForbiddenException();
      }
      return this.clientRepository.findOneBy({ id });
    }
    throw new ForbiddenException();
  }

  async update(id: number, updateClientDto: UpdateClientDto) {
    const item = await this.clientRepository.findOneBy({ id });
    item.firstName = updateClientDto.firstName;
    item.lastName = updateClientDto.lastName;
    item.nickname = updateClientDto.nickname;
    item.phoneNumber = updateClientDto.phoneNumber;
    item.note = updateClientDto.note;

    await this.entityManager.save(item);
  }

  async remove(id: number) {
    this.clientRepository.delete(id);
  }
}
