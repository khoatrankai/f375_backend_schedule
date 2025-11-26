import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService, ConfigModule } from '@nestjs/config';
import * as mssql from 'mssql';
// import { Documents } from './entities/document.entity';
import { Groups } from './entities/group.entity';
import { Users } from './entities/users.entity';
import { PermissionUser } from './entities/permission_user.entity';
import { PermissionGroup } from './entities/permission_group.entity';
import { Documents } from './entities/document.entity';
import { Schedules } from './entities/schedule.entity';
import { UserSchedule } from './entities/user_schedule.entity';
import { UserWork } from './entities/user_work.entity';
import { Works } from './entities/work.entity';
import { FolderGroup } from './entities/folder_group.entity';
import { FolderUser } from './entities/folder_user.entity';
import { Folders } from './entities/folder.entity';
// import { PermissionGroup } from './entities/permission_group.entity';
// import { PermissionUser } from './entities/permission_user.entity';
// import { Schedules } from './entities/schedule.entity';
// import { UserSchedule } from './entities/user_schedule.entity';
// import { UserWork } from './entities/user_work.entity';
// import { Users } from './entities/users.entity';
// import { Works } from './entities/work.entity';


@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const dbName = configService.get<string>('DB_DATABASE');

        // Tạo kết nối tạm để tạo database nếu chưa tồn tại
        const tempConnection = await mssql.connect({
          user: configService.get<string>('DB_USER'),
          password: configService.get<string>('DB_PASSWORD'),
          server: configService.get<string>('DB_HOST'),
          port: parseInt(configService.get<string>('DB_PORT') ?? '1433', 10),
          database: 'master', // Kết nối vào master để tạo DB
          options: {
            encrypt: false,
            trustServerCertificate: true,
          },
        });

        await tempConnection.request().query(`IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = '${dbName}') CREATE DATABASE [${dbName}]`);
        await tempConnection.close();

        // Cấu hình kết nối thật sự đến DB chính
        return {
          type: 'mssql',
          host: configService.get<string>('DB_HOST', 'localhost'),
          port: parseInt(configService.get<string>('DB_PORT') ?? '1433', 10),
          username: configService.get<string>('DB_USER'),
          password: configService.get<string>('DB_PASSWORD'),
          database: dbName,
          entities: [
            Groups,Users,PermissionUser,Documents,Schedules,UserSchedule,UserWork,Works,PermissionGroup,FolderGroup,FolderUser,Folders,FolderGroup
          ],
          // synchronize: true,
          // dropSchema:true,
          options: {
            encrypt: false,
            trustServerCertificate: true,
          },
        };
      },
    }),
  ],
})
export class DatabaseModule {}
