import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { In, Repository } from "typeorm"
import { CreateDocumentDto } from "src/dto/create-document.dto"
import { UpdateDocumentDto } from "src/dto/update-document.dto"
import { Groups } from "src/database/entities/group.entity"
import { Documents } from "src/database/entities/document.entity"
import { Users } from "src/database/entities/users.entity"

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Documents)
    private readonly documentsRepository: Repository<Documents>,
    @InjectRepository(Groups)
    private readonly groupsRepository: Repository<Groups>,
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  async create(createDocumentDto: CreateDocumentDto) {
    // console.log(createDocumentDto)
    const group = createDocumentDto.group ? await this.groupsRepository.findOne({
      where: { id: createDocumentDto.group },
    }) : undefined

    const user = createDocumentDto.user ? await this.usersRepository.findOne({
      where: { id: createDocumentDto.user },
    }) : undefined
    
    const document = this.documentsRepository.create({ ...createDocumentDto,group,user })
    const result = await this.documentsRepository.save(document)
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Document created successfully',
      data: result,
    }
  }

  async findAll(group?:string) {
    if(!group){
      const result = await this.documentsRepository.find({
      order: { created_at: "DESC" }
    })
    return {
      statusCode: HttpStatus.OK,
      message: 'Documents fetched successfully',
      data: result,
    }
    }
    const result = await this.documentsRepository.find({
      order: { created_at: "DESC" },
      where:{group:In([group])}
    })
    return {
      statusCode: HttpStatus.OK,
      message: 'Documents fetched successfully',
      data: result,
    }
  }

  async findOne(id: string) {
    const document = await this.documentsRepository.findOne({
      where: { id }
    })

    if (!document) {
      throw new NotFoundException(`Document with ID ${id} not found`)
    }

    return {
      statusCode: HttpStatus.OK,
      message: 'Document fetched successfully',
      data: document,
    }
  }

  async update(id: string, updateDocumentDto: UpdateDocumentDto) {
    const group = updateDocumentDto.group ? await this.groupsRepository.findOne({
      where: { id: updateDocumentDto.group },
    }) : undefined

    const user = updateDocumentDto.user ? await this.usersRepository.findOne({
      where: { id: updateDocumentDto.user },
    }) : undefined
    
    await this.documentsRepository.update(id,{ ...updateDocumentDto,group,user })
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Document update successfully'
    }
  }

  async remove(id: string) {
    // const document = await this.findOne(id).then(res => res.data)
    await this.documentsRepository.delete({id:id})
    return {
      statusCode: HttpStatus.OK,
      message: 'Document deleted successfully',
      data: null,
    }
  }

  
}
