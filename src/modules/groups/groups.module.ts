import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { GroupsService } from "./groups.service"
import { GroupsController } from "./groups.controller"
import { Groups } from "src/database/entities/group.entity"
import { Users } from "src/database/entities/users.entity"

@Module({
  imports: [TypeOrmModule.forFeature([Groups,Users])],
  controllers: [GroupsController],
  providers: [GroupsService],
})
export class GroupsModule {}
