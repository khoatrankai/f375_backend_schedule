import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn,CreateDateColumn,UpdateDateColumn, OneToMany  } from "typeorm"
import { Groups } from "./group.entity";
import { UserSchedule } from "./user_schedule.entity";



@Entity("schedules")
export class Schedules {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: 'varchar', length: 255 })
  name: string;

  @Column({ type: 'text',nullable:true })
  location: string;

  @Column({ type: 'text',nullable:true })
  description: string;

  @ManyToOne(() => Groups, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'group' })
  group: Groups;  
  
 
  @OneToMany(() => UserSchedule, (listUser) => listUser.schedule)
  users: UserSchedule[];

  @Column({ type: 'datetime2' })
  time_start: Date;

  @Column({ type: 'datetime2' })
  time_end: Date;

  @Column({ type: 'time' })
  time: string; // HH:mm:ss

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;
}
