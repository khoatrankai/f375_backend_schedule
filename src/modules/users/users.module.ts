import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { UsersService } from "./users.service"
import { UsersController } from "./users.controller"
import { Users } from "src/database/entities/users.entity"
import { Groups } from "src/database/entities/group.entity"
import { PermissionUser } from "src/database/entities/permission_user.entity"

@Module({
  imports: [TypeOrmModule.forFeature([Users,Groups,PermissionUser])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
