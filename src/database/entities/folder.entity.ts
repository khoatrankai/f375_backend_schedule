import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,UpdateDateColumn, OneToMany, ManyToOne, JoinColumn  } from "typeorm"
import { Documents } from "./document.entity";
import { FolderGroup } from "./folder_group.entity";
import { Groups } from "./group.entity";


@Entity("folders")
export class Folders {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: 'nvarchar', length: 255 })
  name: string;

  @OneToMany(() => Documents, (order) => order.folder)
  documents: Documents[];

  @OneToMany(() => FolderGroup, (order) => order.folder)
  groups: FolderGroup[];

  @ManyToOne(() => Groups, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'group' })
  group: Groups; 
  
  @Column({ type: 'bit', default: false })
  urgent: boolean;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;
}
