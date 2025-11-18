import { Entity,  CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Users } from './users.entity';
import { Schedules } from './schedule.entity';

@Entity()
export class UserSchedule {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Users, { onDelete: 'SET NULL' })
      @JoinColumn({ name: 'user' })
      user: Users; 

  @ManyToOne(() => Schedules,schedules => schedules.users, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'schedule' })
  schedule: Schedules;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

}