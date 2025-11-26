import { Entity,  CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Groups } from './group.entity';
import { Folders } from './folder.entity';

@Entity()
export class FolderGroup {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Folders, (address) => address.groups)
  @JoinColumn({ name: 'folder' }) // Specify foreign key column name
  folder: Folders;

  @ManyToOne(() => Groups, (address) => address.foldergroups)
  @JoinColumn({ name: 'group' }) // Specify foreign key column name
  group: Groups;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

}