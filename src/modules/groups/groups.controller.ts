import { Controller, Get, Post, Patch, Param, Delete, Body } from "@nestjs/common"
import { GroupsService } from "./groups.service"
import { CreateGroupDto } from "src/dto/create-group.dto"
import { UpdateGroupDto } from "src/dto/update-group.dto"

@Controller("groups")
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  create(@Body() createGroupDto: CreateGroupDto) {
    return this.groupsService.create(createGroupDto)
  }

  @Get()
  findAll() {
    return this.groupsService.findAll()
  }

  @Get('tree')
  findAllTree() {
    return this.groupsService.findAllTree()
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.groupsService.findOne(id)
  }

  @Get("tree/:id")
  findTreeById(@Param("id") id: string) {
    return this.groupsService.findTreeById(id)
  }

  @Post("trees")
  findTreesByIds(@Body('ids') ids:string[]) {
    return this.groupsService.findTreesByIds(ids)
  }

  @Patch(":id")
  update(@Param("id") id: string, @Body() updateGroupDto: UpdateGroupDto) {
    return this.groupsService.update(id, updateGroupDto)
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.groupsService.remove(id)
  }
}
