import { HttpStatus, Injectable, NotFoundException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { In, Repository } from "typeorm"
import { Groups } from "src/database/entities/group.entity"
// import { Users } from "src/database/entities/users.entity"
import { Folders } from "src/database/entities/folder.entity"
import { CreateFolderDto } from "src/dto/create-folder.dto"
import { UpdateFolderDto } from "src/dto/update-folder.dto"
import { FolderGroup } from "src/database/entities/folder_group.entity"

@Injectable()
export class FoldersService {
  constructor(
    @InjectRepository(Folders)
    private readonly foldersRepository: Repository<Folders>,
    @InjectRepository(Groups)
    private readonly groupsRepository: Repository<Groups>,
     @InjectRepository(FolderGroup)
    private readonly folderGroupsRepository: Repository<FolderGroup>,
    // @InjectRepository(Users)
    // private readonly usersRepository: Repository<Users>,
  ) {}

  async create(createFolderDto: CreateFolderDto) {
    // console.log(createDocumentDto)
    const group = createFolderDto.group ? await this.groupsRepository.findOne({
      where: { id: createFolderDto.group },
    }) : undefined

    
    
    const folder = this.foldersRepository.create({ ...createFolderDto,group,groups:undefined })
    const result = await this.foldersRepository.save(folder)
    if(result && createFolderDto?.groups?.length > 0){
      const saveFolder = await Promise.all(createFolderDto.groups?.map(async(dt) => {
        const group = await this.groupsRepository.findOne({where:{id:dt}})
        return this.folderGroupsRepository.create({group,folder})
      }))
      await this.folderGroupsRepository.save(saveFolder)
    }
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Folder created successfully',
      data: result,
    }
  }

  

  async findAll(group?:string) {
    if(!group){
      const result = await this.foldersRepository.find({
      relations:['documents','groups'],
      order: { created_at: "DESC" }
      })
      return {
        statusCode: HttpStatus.OK,
        message: 'Folders fetched successfully',
        data: result,
      }
    }
    const result = await this.foldersRepository.find({
      relations:['documents','groups','groups.group'],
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
    const folder = await this.foldersRepository.findOne({
      relations:['documents','groups','groups.group'],
      where: { id }
    })

    if (!folder) {
      throw new NotFoundException(`Folder with ID ${id} not found`)
    }

    return {
      statusCode: HttpStatus.OK,
      message: 'Folder fetched successfully',
      data: folder,
    }
  }

  async update(id: string, updateFolderDto: UpdateFolderDto) {
    const group = updateFolderDto.group ? await this.groupsRepository.findOne({
      where: { id: updateFolderDto.group },
    }) : undefined

    
    const result = await this.foldersRepository.update(id,{ ...updateFolderDto,group,groups:undefined })
     if(result && updateFolderDto?.groups?.length > 0){
      const folder = await this.foldersRepository.findOne({where:{id}})
      await this.folderGroupsRepository.delete({folder})
      const saveFolder = await Promise.all(updateFolderDto.groups?.map(async(dt) => {
        const group = await this.groupsRepository.findOne({where:{id:dt}})
        return this.folderGroupsRepository.create({group,folder})
      }))
      await this.folderGroupsRepository.save(saveFolder)
    }
    return {
      statusCode: HttpStatus.OK,
      message: 'Folder update successfully'
    }
  }

  async remove(id: string) {
    await this.folderGroupsRepository.delete({ folder: { id } });

     const folder = await this.foldersRepository.findOneBy({ id });

  if (!folder) {
    throw new NotFoundException("Folder not found");
  }

  await this.foldersRepository.remove(folder);

  return {
    statusCode: HttpStatus.OK,
    message: 'Folder deleted successfully',
    data: null,
  }
  }

  
}
