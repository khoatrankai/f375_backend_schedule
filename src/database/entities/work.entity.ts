import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,CreateDateColumn,UpdateDateColumn, OneToMany  } from "typeorm"
import { Groups } from "./group.entity";
import { UserWork } from "./user_work.entity";


@Entity("works")
export class Works {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: 'varchar', length: 255 })
  name: string;


  @Column({ type: 'varchar', length: 255,nullable:true })
  commandant: string;

  @Column({ type: 'text',nullable:true })
  description: string;

  @ManyToOne(() => Groups, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'group' })
  group: Groups;  
  
  @Column({
  type: 'varchar',
  length: 20,
  default: 'waitting',
  })
  status: string;

  
  @Column({ type: 'bit', default: false })
  urgent: boolean;

  @OneToMany(() => UserWork, (listUser) => listUser.work)
  users: UserWork[];

  @Column({ type: 'datetime2' })
  time_start: Date;

  @Column({ type: 'datetime2' })
  time_end: Date;

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;
}
