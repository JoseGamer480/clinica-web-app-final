import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async onModuleInit() {
    await this.ensureAdmin();
  }

  async ensureAdmin() {
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const existing = await this.usersRepository.findOne({
      where: { username: adminUsername },
    });
    if (existing) {
      return existing;
    }
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    const admin = this.usersRepository.create({
      username: adminUsername,
      passwordHash,
      role: UserRole.admin,
    });
    return this.usersRepository.save(admin);
  }

  async findByUsername(username: string) {
    return this.usersRepository.findOne({ where: { username } });
  }

  async findById(id: number) {
    return this.usersRepository.findOne({ where: { id } });
  }

  async findAll() {
    return this.usersRepository.find();
  }

  async create(dto: CreateUserDto) {
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = this.usersRepository.create({
      username: dto.username,
      passwordHash,
      role: dto.role,
      expertId: dto.expertId,
      clientId: dto.clientId,
    });
    return this.usersRepository.save(user);
  }

  toSafeUser(user: User) {
    const { passwordHash, ...safe } = user;
    return safe;
  }
}
