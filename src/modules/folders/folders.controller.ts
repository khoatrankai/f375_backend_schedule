import { Controller, Get, Post, Body, Patch, Param, Delete,  Query } from "@nestjs/common"
import {  FoldersService } from "./folders.service"
import { CreateFolderDto } from "src/dto/create-folder.dto";
import { UpdateFolderDto } from "src/dto/update-folder.dto";
// import { storageDocumentsConfig } from "src/lib/multer-upload";

@Controller("folders")
export class FoldersController {
  constructor(private readonly foldersService: FoldersService) {}

  @Post()
  create(@Body() createFolderDto: CreateFolderDto) {
    // console.log(createDocumentDto)
   
    
    
    return this.foldersService.create(createFolderDto);
  }

//    @Post('links')
//   @UseInterceptors(
//   AnyFilesInterceptor({
//     storage: customStorageConfig,
//     // limits: { fileSize: 1024 * 1024 * 100 }, // Optional
//   }),
// )
//   creates(@UploadedFiles() files: Express.Multer.File[],@Body() createDocumentDto: CreateDocumentDto) {
//     // console.log(createDocumentDto)
//     const docFile = files.find(f => f.fieldname === 'coverDocument');
//     if (docFile) {
//         createDocumentDto.link = `/public/documents?id=${docFile.filename}`;
//       }
//     return this.foldersService.creates(createDocumentDto);
//   }



  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.foldersService.findOne(id);
  }

  @Get()
  findAll(@Query("group") id: string) {
    return this.foldersService.findAll(id);
  }

  @Patch(":id")
  update(@Param("id") id: string,@Body() updateFolderDto: UpdateFolderDto) {
    return this.foldersService.update(id, updateFolderDto)
  }



  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.foldersService.remove(id);
  }

 
}
