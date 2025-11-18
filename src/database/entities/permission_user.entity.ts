import { Entity,  CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Users } from './users.entity';
import { Groups } from './group.entity';

@Entity()
export class PermissionUser {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Users, { onDelete: 'SET NULL' })
      @JoinColumn({ name: 'user' })
      user: Users; 

  @ManyToOne(() => Groups, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'group' })
  group: Groups; 

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

}