import { Controller, Get, Post, Patch, Param, Delete, Body, Query } from "@nestjs/common"
import { WorksService } from "./works.service"
import { CreateWorkDto } from "src/dto/create-work.dto"
import { UpdateWorkDto } from "src/dto/update-work.dto"

@Controller("works")
export class WorksController {
  constructor(private readonly worksService: WorksService) {}

  @Post()
  create(@Body() createWorkDto: CreateWorkDto) {
    return this.worksService.create(createWorkDto)
  }

  @Get()
  findAll(@Query('group') group:string) {
    return this.worksService.findAll(group)
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.worksService.findOne(id)
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateWorkDto: UpdateWorkDto) {
    return this.worksService.update(id, updateWorkDto)
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.worksService.remove(id)
  }
}
