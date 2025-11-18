import { Entity, PrimaryGeneratedColumn, Column,CreateDateColumn,UpdateDateColumn, TreeChildren, TreeParent, OneToMany, JoinColumn  } from "typeorm"
import { Users } from "./users.entity";
import { PermissionUser } from "./permission_user.entity";
import { Documents } from "./document.entity";
import { Schedules } from "./schedule.entity";
import { PermissionGroup } from "./permission_group.entity";



@Entity("groups")
export class Groups {
  @PrimaryGeneratedColumn("uuid")
  id: string

  @Column({ type: 'nvarchar', length: 255 })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ type: 'nvarchar', length: 255,nullable:true })
  commandant: string;

  @Column({ type: 'text',nullable:true })
  description: string;

  @TreeParent()
  @JoinColumn({ name: 'parent' })
  parent: Groups  | null;

  @TreeChildren()
  children: Groups[];

   @OneToMany(() => Users, (users) => users.group)
  users: Users[];

  @OneToMany(() => Documents, (documents) => documents.group)
  documents: Documents[];

  @OneToMany(() => Schedules, (schedules) => schedules.group)
  schedules: Schedules[];

  @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

  @OneToMany(() => PermissionGroup, (order) => order.group_one)
  group_one: PermissionGroup[];

  @OneToMany(() => PermissionGroup, (order) => order.group_two)
  group_two: PermissionGroup[];

   @OneToMany(() => PermissionUser, (permissionUser) => permissionUser.group                                                                      )
  permission_user: PermissionUser[];

}
