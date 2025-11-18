import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,CreateDateColumn,UpdateDateColumn  } from "typeorm"
import { Groups } from "./group.entity";
import { Users } from "./users.entity";


@Entity("documents")
export class Documents {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: 'nvarchar', length: 255 })
  name: string;

  @Column({ type: 'text',nullable:true })
  description: string;

  @Column({ type: 'text',nullable:true })
  link: string;

  @ManyToOne(() => Groups, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'group' })
  group: Groups;  

  @ManyToOne(() => Users, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user' })
  user: Users; 
  
  @Column({ type: 'bit', default: false })
  urgent: boolean;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;
}
