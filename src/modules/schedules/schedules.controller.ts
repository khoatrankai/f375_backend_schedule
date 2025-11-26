import { Controller, Get, Post, Patch, Param, Delete, Body, Query } from "@nestjs/common"
import { SchedulesService } from "./schedules.service"
import { CreateScheduleDto } from "src/dto/create-schedule.dto"
import { UpdateScheduleDto } from "src/dto/update-schedule.dto"

@Controller("schedules")
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Post()
  create(@Body() createScheduleDto: CreateScheduleDto) {
    return this.schedulesService.create(createScheduleDto)
  }

  @Get()
  findAll(@Query('group') group:string) {
    return this.schedulesService.findAll(group)
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.schedulesService.findOne(id)
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateWorkDto: UpdateScheduleDto) {
    return this.schedulesService.update(id, updateWorkDto)
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.schedulesService.remove(id)
  }
}
