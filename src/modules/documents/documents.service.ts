import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { In, Repository } from "typeorm"
import { CreateDocumentDto } from "src/dto/create-document.dto"
import { UpdateDocumentDto } from "src/dto/update-document.dto"
import { Groups } from "src/database/entities/group.entity"
import { Documents } from "src/database/entities/document.entity"
import { Users } from "src/database/entities/users.entity"
import { CreateDocumentsDto } from "src/dto/create-documents.dto"
import { Folders } from "src/database/entities/folder.entity"

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Documents)
    private readonly documentsRepository: Repository<Documents>,
    @InjectRepository(Groups)
    private readonly groupsRepository: Repository<Groups>,
    @InjectRepository(Folders)
    private readonly foldersRepository: Repository<Folders>,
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

    const folder = createDocumentDto.folder ? await this.foldersRepository.findOne({
      where: { id: createDocumentDto.folder },
    }) : undefined
    
    const document = this.documentsRepository.create({ ...createDocumentDto,group,user,folder })
    const result = await this.documentsRepository.save(document)
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Document created successfully',
      data: result,
    }
  }

  async creates(createDocumentsDto: CreateDocumentsDto) {
    // console.log(createDocumentDto)
    const group = createDocumentsDto.group ? await this.groupsRepository.findOne({
      where: { id: createDocumentsDto.group },
    }) : undefined

    const folder = createDocumentsDto.folder ? await this.foldersRepository.findOne({
      where: { id: createDocumentsDto.folder },
    }) : undefined

    const user = createDocumentsDto.user ? await this.usersRepository.findOne({
      where: { id: createDocumentsDto.user },
    }) : undefined
    const document = createDocumentsDto?.links?.map((dt,index) => {
      return this.documentsRepository.create({ ...createDocumentsDto,group,folder,user,link:dt,name:createDocumentsDto?.names?.[index] })
    })
    if(document.length>0)
    {
       const result = await this.documentsRepository.save(document)
      return {
        statusCode: HttpStatus.CREATED,
        message: 'Documents created successfully',
        data: result,
      }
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

  async findAllFolder(folder?:string) {
    
    const result = await this.documentsRepository.find({
      order: { created_at: "DESC" },
      where:{folder:In([folder])}
    })
    return {
      statusCode: HttpStatus.OK,
      message: 'Folders fetched successfully',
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
    const folder = updateDocumentDto.folder ? await this.foldersRepository.findOne({
      where: { id: updateDocumentDto.folder },
    }) : undefined
    const user = updateDocumentDto.user ? await this.usersRepository.findOne({
      where: { id: updateDocumentDto.user },
    }) : undefined
    
    await this.documentsRepository.update(id,{ ...updateDocumentDto,group,user,folder })
    return {
      statusCode: HttpStatus.OK,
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
