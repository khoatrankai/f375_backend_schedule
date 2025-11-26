import { Injectable, NotFoundException, HttpStatus } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {  type Repository, type TreeRepository } from "typeorm";
import type { CreateGroupDto } from "src/dto/create-group.dto";
import type { UpdateGroupDto } from "src/dto/update-group.dto";
import { Groups } from "src/database/entities/group.entity";
import { PermissionGroup } from "src/database/entities/permission_group.entity";

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Groups) private groupsRepository: Repository<Groups>,
    @InjectRepository(PermissionGroup) private permissionGroupsRepository: Repository<PermissionGroup>,
    @InjectRepository(Groups) private groupsTreeRepository: TreeRepository<Groups>,
  ) {}

  async create(createGroupDto: CreateGroupDto) {
    if(createGroupDto.parent){
      const parent = await this.groupsRepository.findOne({where:{id:createGroupDto.parent}})
      const group = this.groupsRepository.create({...createGroupDto,parent});
      
      const newGroup = await this.groupsRepository.save(group);
      if(createGroupDto.groups && newGroup){
        const newPermission = createGroupDto.groups?.map(dt =>{
          return  this.permissionGroupsRepository.create({group_one:newGroup,group_two:{id:dt}})
        })
        return await this.permissionGroupsRepository.save(newPermission)
      }
    }else{
      const group = this.groupsRepository.create({...createGroupDto,parent:null});
      const newGroup = await this.groupsRepository.save(group);
      if(createGroupDto.groups && newGroup){
        const newPermission = createGroupDto.groups?.map(dt =>{
          return  this.permissionGroupsRepository.create({group_one:newGroup,group_two:{id:dt}})
        })
        return await this.permissionGroupsRepository.save(newPermission)
      }
    }
    
  }

  async findAll(): Promise<any> {
    const groups = await this.groupsRepository.find({relations:['parent','group_one','group_one.group_two']});

    return {
      statusCode: HttpStatus.OK,
      message: "Groups fetched successfully",
      data: groups,
    };
  }

  async findAllTree(): Promise<any> {
    const groups = await this.groupsTreeRepository.findTrees();

    return {
      statusCode: HttpStatus.OK,
      message: "Groups fetched successfully",
      data: groups,
    };
  }

  async findTreeById(id: string) {
  const node = await this.groupsRepository.findOne({
    where: { id },
  });

  if (!node) {
    throw new Error('Group not found');
  }

  const tree = await this.groupsTreeRepository.findDescendantsTree(node);

  return {
    statusCode: 200,
    message: "Group subtree fetched successfully",
    data: tree,
  };
}

async findTreesByIds(ids: string[]) {
  const result = [];

  for (const id of ids) {
    // Lấy node cha
    const node = await this.groupsRepository.findOne({
      where: { id }
    });

    if (!node) continue;

    // Lấy cây từ node đó
    const tree = await this.groupsTreeRepository.findDescendantsTree(node);
    
    result.push(tree);
  }

  return {
      statusCode: HttpStatus.OK,
      message: "Groups fetched successfully",
      data: result,
    };
}

async findTreeByUser(){
  
}

  async findOne(id: string): Promise<any> {
    const group = await this.groupsRepository.findOne({
      where: { id },
      relations: ["users","documents","schedules","group_one","group_one.group_two"],
    });

    if (!group) {
      throw new NotFoundException(`Group with ID ${id} not found`);
    }

    return {
      statusCode: HttpStatus.OK,
      message: "Group fetched successfully",
      data: group,
    };
  }

  async update(id: string, updateGroupDto: UpdateGroupDto): Promise<Groups> {
  const group = await this.groupsRepository.findOne({
    where: { id },
    relations: ['parent'], // cần nếu bạn đang dùng Tree
  });

  if (!group) {
    throw new Error('Group not found');
  }

  // Nếu có parent mới
  Object.assign(group, updateGroupDto);
  if (updateGroupDto.parent) {
    const parent = await this.groupsRepository.findOne({
      where: { id: updateGroupDto.parent },
    });

    if (!parent) {
      throw new Error(`Parent group not found: ${updateGroupDto.parent}`);
    }

    group.parent = parent;
  }
      if(updateGroupDto.groups && group){
        await this.permissionGroupsRepository.delete({group_one:group})
        const newPermission = updateGroupDto.groups?.map(dt =>{
          return  this.permissionGroupsRepository.create({group_one:group,group_two:{id:dt}})
        })
        await this.permissionGroupsRepository.save(newPermission)
      }
  // Gán các field khác
  
  // delete group.parent; // tránh assign đè từ DTO nếu DTO có parent field
  return this.groupsRepository.save(group);
}

  async remove(id: string) {
const qb = this.groupsTreeRepository.manager;

  // 1. Xóa trong closure table trước
  await qb
    .createQueryBuilder()
    .delete()
    .from("groups_closure")
    .where("id_ancestor = :id OR id_descendant = :id", { id })
    .execute();

  // 2. Xóa node chính
  await qb
    .createQueryBuilder()
    .delete()
    .from("groups")
    .where("id = :id", { id })
    .execute();

  return {
    statusCode: HttpStatus.OK,
    message: "Xóa thành công",
  };
  }
}
