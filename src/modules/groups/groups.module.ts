import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { GroupsService } from "./groups.service"
import { GroupsController } from "./groups.controller"
import { Groups } from "src/database/entities/group.entity"
import { Users } from "src/database/entities/users.entity"
import { PermissionGroup } from "src/database/entities/permission_group.entity"

@Module({
  imports: [TypeOrmModule.forFeature([Groups,PermissionGroup
    ,Users])],
  controllers: [GroupsController],
  providers: [GroupsService],
})
export class GroupsModule {}
