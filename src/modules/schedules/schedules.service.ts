import { Injectable, NotFoundException, HttpStatus } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import {  In, type Repository } from "typeorm";
import { Groups } from "src/database/entities/group.entity";
import { Users } from "src/database/entities/users.entity";
import { Schedules } from "src/database/entities/schedule.entity";
import { UserSchedule } from "src/database/entities/user_schedule.entity";
import { CreateScheduleDto } from "src/dto/create-schedule.dto";
import { UpdateScheduleDto } from "src/dto/update-schedule.dto";

@Injectable()
export class SchedulesService {
  constructor(
    @InjectRepository(Groups) private groupsRepository: Repository<Groups>,
    @InjectRepository(Schedules) private schedulesRepository: Repository<Schedules>,
    @InjectRepository(Users) private usersRepository: Repository<Users>,
    @InjectRepository(UserSchedule) private userSchedulesRepository: Repository<UserSchedule>,
  ) {}

  async create(createScheduleDto: CreateScheduleDto){
   
      const group = createScheduleDto.group ? await this.groupsRepository.findOne({where:{id:createScheduleDto.group}}) : undefined
      const {users,...resData} = createScheduleDto
      const newSchedule = this.schedulesRepository.create({...resData,group});
      const resOk = await this.schedulesRepository.save(newSchedule);
      if(users && resOk){
        const dataNew = await Promise.all(users.map( async (dt) =>{
          const user = await this.usersRepository.findOne({where:{id:dt}})
          return this.userSchedulesRepository.create({user,schedule:newSchedule})
        }))
        await this.userSchedulesRepository.save(dataNew)
      }
      return {
        statusCode:HttpStatus.CREATED,
        message:"Lịch trình đã được tạo"
      }
   
    
  }

  async findAll(group?:string): Promise<any> {
    if(group){
      const schedules = await this.schedulesRepository.find({where:{group:In([group])},relations:['group','users']});

      return {
        statusCode: HttpStatus.OK,
        message: "Schedules fetched successfully",
        data: schedules,
      };
    }
    const schedules = await this.schedulesRepository.find({relations:['group','users']});

    return {
      statusCode: HttpStatus.OK,
      message: "Works fetched successfully",
      data: schedules,
    };
  }

 

  async findOne(id: string): Promise<any> {
    const schedule = await this.schedulesRepository.findOne({
      where: { id },
      relations: ["users","group"],
    });

    if (!schedule) {
      throw new NotFoundException(`Schedule with ID ${id} not found`);
    }

    return {
      statusCode: HttpStatus.OK,
      message: "Schedule fetched successfully",
      data: schedule,
    };
  }

  async update(id: string, updateScheduleDto: UpdateScheduleDto) {
    const group = updateScheduleDto.group ? await this.groupsRepository.findOne({where:{id:updateScheduleDto.group}}) : undefined
      const {users,...resData} = updateScheduleDto
      const newSchedule = await this.schedulesRepository.update(id,{...resData,group});
      if(users && newSchedule){
        await this.userSchedulesRepository.delete({schedule:In([id])})
        const scheduleUpdate = await this.schedulesRepository.findOne({where:{id}})
        const dataNew = await Promise.all(users.map( async (dt) =>{
          const user = await this.usersRepository.findOne({where:{id:dt}})
          return this.userSchedulesRepository.create({user,schedule:scheduleUpdate})
        }))
        await this.userSchedulesRepository.save(dataNew)
      }
      return {
        statusCode:HttpStatus.OK,
        message:"Lịch trình đã được cập nhật"
      }
   
   
  }

  async remove(id: string): Promise<void> {
    await this.schedulesRepository.delete({id}); // tương tự, `.data` chứa entity
  }
}
