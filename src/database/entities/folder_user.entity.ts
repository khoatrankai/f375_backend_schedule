import { Entity,  CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Folders } from './folder.entity';
import { Users } from './users.entity';

@Entity()
export class FolderUser {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Folders, (address) => address.groups)
  @JoinColumn({ name: 'folder' }) // Specify foreign key column name
  folder: Folders;

  @ManyToOne(() => Users, (address) => address.folders)
  @JoinColumn({ name: 'user' }) // Specify foreign key column name
  user: Users;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

}