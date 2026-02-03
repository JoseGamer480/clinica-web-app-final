import { Column, Entity } from 'typeorm';
import { AbstractEntity } from 'src/database/abstract.entity';

export enum UserRole {
  admin = 'admin',
  medico = 'medico',
  paciente = 'paciente',
}

@Entity()
export class User extends AbstractEntity<User> {
  @Column({ unique: true })
  username: string;

  @Column()
  passwordHash: string;

  @Column({ type: 'enum', enum: UserRole })
  role: UserRole;

  @Column({ nullable: true })
  expertId?: number;

  @Column({ nullable: true })
  clientId?: number;
}
