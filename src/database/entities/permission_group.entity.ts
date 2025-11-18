import { Entity,  CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Groups } from './group.entity';

@Entity()
export class PermissionGroup {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Groups, (address) => address.group_one)
  @JoinColumn({ name: 'group_one' }) // Specify foreign key column name
  group_one: Groups;

  @ManyToOne(() => Groups, (address) => address.group_two)
  @JoinColumn({ name: 'group_two' }) // Specify foreign key column name
  group_two: Groups;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

}