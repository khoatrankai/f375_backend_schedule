import { Injectable, NotFoundException, HttpStatus } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { In, Repository } from "typeorm"
import { CreateUserDto } from "src/dto/create-user.dto"
import { UpdateUserDto } from "src/dto/update-user.dto"
import { Users } from "src/database/entities/users.entity"
import { Groups } from "src/database/entities/group.entity"

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
    @InjectRepository(Groups)
    private groupsRepository: Repository<Groups>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const group = await this.groupsRepository.findOne({ where: { id: createUserDto.group } })
    const user = this.usersRepository.create({ ...createUserDto, group })
    const result = await this.usersRepository.save(user)
    return {
      statusCode: HttpStatus.CREATED,
      message: "User created successfully",
      data: result,
    }
  }

  async findAll(role?: string) {
  const query = this.usersRepository.createQueryBuilder("user")
    .leftJoinAndSelect("user.group", "group")

  if (role) {
    query.andWhere("user.role = :role", { role })
  }

  const users = await query.getMany()

  return {
    statusCode: HttpStatus.OK,
    message: "All users fetched successfully",
    data: users,
  }
}
  async login(data:any) {
    const users = await this.usersRepository.findOne({
      where: { email:In([data?.email]),password:In([data?.password]) },
      relations: ["group"],
    })
    return {
      statusCode: users?HttpStatus.OK:HttpStatus.BAD_REQUEST,
      message: users?"Login success":"Login fail",
      data: users,
    }
  }

  async findOne(id: string) {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ["group"],
    })

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`)
    }

    return {
      statusCode: HttpStatus.OK,
      message: "User fetched successfully",
      data: user,
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id).then(res => res.data)
    Object.assign(user, updateUserDto)
    const result = await this.usersRepository.save(user)
    return {
      statusCode: HttpStatus.OK,
      message: "User updated successfully",
      data: result,
    }
  }

  async remove(id: string) {
    // const user = await this.findOne(id).then(res => res.data)
    await this.usersRepository.delete({id})
    return {
      statusCode: HttpStatus.OK,
      message: "User deleted successfully",
      data: null,
    }
  }

  async findByGroup(groupId: string) {
    const users = await this.usersRepository.find({
      where: { group: In([groupId]) },
      relations: ["group"],
    })
    return {
      statusCode: HttpStatus.OK,
      message: `Users in group ${groupId} fetched successfully`,
      data: users,
    }
  }

}
