import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { Groups } from "src/database/entities/group.entity"
import { UserWork } from "src/database/entities/user_work.entity"
import { Users } from "src/database/entities/users.entity"
import { WorksController } from "./works.controller"
import { WorksService } from "./works.service"
import { Works } from "src/database/entities/work.entity"

@Module({
  imports: [TypeOrmModule.forFeature([Groups,Users,UserWork,Works])],
  controllers: [WorksController],
  providers: [WorksService],
})
export class WorksModule {}
