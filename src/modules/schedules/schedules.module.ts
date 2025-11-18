import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { Groups } from "src/database/entities/group.entity"
import { UserSchedule } from "src/database/entities/user_schedule.entity"
import { Users } from "src/database/entities/users.entity"
import { SchedulesController } from "./schedules.controller"
import { SchedulesService } from "./schedules.service"
import { Schedules } from "src/database/entities/schedule.entity"

@Module({
  imports: [TypeOrmModule.forFeature([Groups,Users,UserSchedule,Schedules])],
  controllers: [SchedulesController],
  providers: [SchedulesService],
})
export class SchedulesModule {}
