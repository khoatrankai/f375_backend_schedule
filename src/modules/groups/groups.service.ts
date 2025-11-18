import { Injectable, NotFoundException, HttpStatus } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import type { Repository, TreeRepository } from "typeorm";
import type { CreateGroupDto } from "src/dto/create-group.dto";
import type { UpdateGroupDto } from "src/dto/update-group.dto";
import { Groups } from "src/database/entities/group.entity";

@Injectable()
export class GroupsService {
  constructor(
    @InjectRepository(Groups) private groupsRepository: Repository<Groups>,
    @InjectRepository(Groups) private groupsTreeRepository: TreeRepository<Groups>,
  ) {}

  async create(createGroupDto: CreateGroupDto): Promise<Groups> {
    if(createGroupDto.parent){
      const parent = await this.groupsRepository.findOne({where:{id:createGroupDto.parent}})
      const group = this.groupsRepository.create({...createGroupDto,parent});
      return this.groupsRepository.save(group);
    }else{
      const group = this.groupsRepository.create({...createGroupDto,parent:null});
      return this.groupsRepository.save(group);
    }
    
  }

  async findAll(): Promise<any> {
    const groups = await this.groupsRepository.find({relations:['parent']});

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

  async findOne(id: string): Promise<any> {
    const group = await this.groupsRepository.findOne({
      where: { id },
      relations: ["users","documents","schedules"],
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
    if(updateGroupDto.parent){
        const parent = await this.groupsRepository.find({where:{id:updateGroupDto.parent}})      
       const group = await this.findOne(id);
      Object.assign(group.data, {...updateGroupDto,parent}); // sửa chỗ này vì findOne giờ trả về object có `data`
      return this.groupsRepository.save(group.data);
    }else{
      const group = await this.findOne(id);
      Object.assign(group.data,updateGroupDto); // sửa chỗ này vì findOne giờ trả về object có `data`
      return this.groupsRepository.save(group.data);
    }
   
  }

  async remove(id: string): Promise<void> {
    const group = await this.findOne(id);
    await this.groupsRepository.remove(group.data); // tương tự, `.data` chứa entity
  }
}
