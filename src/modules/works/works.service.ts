import { Injectable, NotFoundException, HttpStatus } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {  In, type Repository } from "typeorm";
import { Groups } from "src/database/entities/group.entity";
import { Works } from "src/database/entities/work.entity";
import { CreateWorkDto } from "src/dto/create-work.dto";
import { UserWork } from "src/database/entities/user_work.entity";
import { Users } from "src/database/entities/users.entity";
import { UpdateWorkDto } from "src/dto/update-work.dto";

@Injectable()
export class WorksService {
  constructor(
    @InjectRepository(Groups) private groupsRepository: Repository<Groups>,
    @InjectRepository(Works) private worksRepository: Repository<Works>,
    @InjectRepository(Users) private usersRepository: Repository<Users>,
    @InjectRepository(UserWork) private userWorksRepository: Repository<UserWork>,
  ) {}

  async create(createWorkDto: CreateWorkDto){
   
      const group = createWorkDto.group ? await this.groupsRepository.findOne({where:{id:createWorkDto.group}}) : undefined
      const {users,...resData} = createWorkDto
      const newWork = this.worksRepository.create({...resData,group});
      const resOk = await this.worksRepository.save(newWork);
      if(users && resOk){
        const dataNew = await Promise.all(users.map( async (dt) =>{
          const user = await this.usersRepository.findOne({where:{id:dt}})
          return this.userWorksRepository.create({user,work:newWork})
        }))
        await this.userWorksRepository.save(dataNew)
      }
      return {
        statusCode:HttpStatus.CREATED,
        message:"Công việc đã được tạo"
      }
   
    
  }

  async findAll(group?:string,time_end?:string,time_start?:string): Promise<any> {
    if(group){
      // const start = new Date(time_start).toISOString().split('T')[0];
      //   const end = new Date(time_end).toISOString().split('T')[0];
      //   const data = await this.worksRepository
      //     .createQueryBuilder('work')
      //     .leftJoinAndSelect('work.activity', 'activity')
      //     .leftJoinAndSelect('work.list_user', 'list_user')
      //     .leftJoinAndSelect('work.status', 'status-work')
      //     .where(
      //       ' DATE(work.time_end) >= :start AND DATE(work.time_end) <= :end',
      //       { start, end },
      //     )
      //     .orderBy('work.time_end', 'ASC')
      //     .getMany();
      const works = await this.worksRepository.find({relations:['users','users.user','group'],where:{group:In([group])}});

      return {
        statusCode: HttpStatus.OK,
        message: "Works fetched successfully",
        data: works,
      };
    }
    const works = await this.worksRepository.find({relations:['users','users.user','group']});

    return {
      statusCode: HttpStatus.OK,
      message: "Works fetched successfully",
      data: works,
    };
  }

 

  async findOne(id: string): Promise<any> {
    const work = await this.worksRepository.findOne({
      where: { id },
      relations: ["users"],
    });

    if (!work) {
      throw new NotFoundException(`Work with ID ${id} not found`);
    }

    return {
      statusCode: HttpStatus.OK,
      message: "Work fetched successfully",
      data: work,
    };
  }

  async update(id: string, updateWorkDto: UpdateWorkDto) {
    const group = updateWorkDto.group ? await this.groupsRepository.findOne({where:{id:updateWorkDto.group}}) : undefined
      const {users,...resData} = updateWorkDto
      const newWork = await this.worksRepository.update(id,{...resData,group});
      if(users && newWork){
        await this.userWorksRepository.delete({work:In([id])})
        const workUpdate = await this.worksRepository.findOne({where:{id}})
        const dataNew = await Promise.all(users.map( async (dt) =>{
          const user = await this.usersRepository.findOne({where:{id:dt}})
          return this.userWorksRepository.create({user,work:workUpdate})
        }))
        await this.userWorksRepository.save(dataNew)
      }
      return {
        statusCode:HttpStatus.CREATED,
        message:"Công việc đã được cập nhật"
      }
   
   
  }

  async remove(id: string): Promise<void> {
    await this.worksRepository.delete({id}); // tương tự, `.data` chứa entity
  }
}
