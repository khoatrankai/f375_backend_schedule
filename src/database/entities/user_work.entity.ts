import { Entity,  CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Works } from './work.entity';
import { Users } from './users.entity';

@Entity()
export class UserWork {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Users, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user' })
  user: Users; 

  @ManyToOne(() => Works,work => work.users, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'work' })
  work: Works;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

}