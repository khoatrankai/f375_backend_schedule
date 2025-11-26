import {
  Entity,
  Column,
  OneToMany,
  JoinColumn,
  ManyToOne,CreateDateColumn,UpdateDateColumn,
  PrimaryGeneratedColumn
} from 'typeorm';
import { Groups } from './group.entity';
import {  UserWork } from './user_work.entity';
import { PermissionUser } from './permission_user.entity';
import { FolderUser } from './folder_user.entity';

@Entity('users')
export class Users {
@PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ type: 'nvarchar', length: 255, default: '' })
  name: string;

  @Column({ type: 'nvarchar', length: 255, default: '' })
  email: string;

  @Column({ type: 'varchar',length:255, default: '123456' })
  password: string;

  @Column({
  type: 'varchar',
  length: 20,
  default: 'active',
  })
  status: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: 'binh_nhi',
  })
  level: string;

  @Column({
   type: 'varchar',
    length: 20,
    default: 'user',
  })
  role: string;

  @ManyToOne(() => Groups, { onDelete: 'SET NULL' })
    @JoinColumn({ name: 'group' })
    group: Groups; 

   @CreateDateColumn({ type: 'datetime2' })
  created_at: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updated_at: Date;

  @OneToMany(() => UserWork, (listUser) => listUser.user                                                                      )
  works: UserWork[];

  @OneToMany(() => FolderUser, (order) => order.user)
  folders: FolderUser[];

  @OneToMany(() => PermissionUser, (permissionUser) => permissionUser.user                                                                      )
  permission: PermissionUser[];
}
