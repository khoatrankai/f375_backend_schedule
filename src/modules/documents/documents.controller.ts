import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles, Query } from "@nestjs/common"
import { UpdateDocumentDto } from "src/dto/update-document.dto";
import { DocumentsService } from "./documents.service";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { customStorageConfig } from "src/lib/multer-upload";
import { CreateDocumentsDto } from "src/dto/create-documents.dto";
// import { storageDocumentsConfig } from "src/lib/multer-upload";

@Controller("documents")
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post()
  @UseInterceptors(
  AnyFilesInterceptor({
    storage: customStorageConfig,
    // limits: { fileSize: 1024 * 1024 * 100 }, // Optional
  }),
)
  create(@UploadedFiles() files: Express.Multer.File[],@Body() createDocumentsDto: CreateDocumentsDto) {
    // console.log(createDocumentDto)
    const docFile = files.map(dt => `/public/documents/${dt.filename}`) ?? []
    
    
    return this.documentsService.creates({...createDocumentsDto,links:docFile,names:files.map(dt => dt.filename)});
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
//     return this.documentsService.creates(createDocumentDto);
//   }



  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.documentsService.findOne(id);
  }

  @Get()
  findAll(@Query("group") id: string,@Query("folder") folder: string) {
    if(folder){
      return this.documentsService.findAllFolder(folder)
    }
    return this.documentsService.findAll(id);
  }

  

  @Patch(":id")
  // @UseInterceptors(
  //     FileInterceptor('coverDocument', {
  //       storage: storageDocumentsConfig,
  //     }),
  //   )
  @UseInterceptors(
  AnyFilesInterceptor({
    storage: customStorageConfig,
    // limits: { fileSize: 1024 * 1024 * 100 }, // Optional
  }),
)
  update(@UploadedFiles() files: Express.Multer.File[],@Param("id") id: string, @Body() updateDocumentDto: UpdateDocumentDto) {
    const docFile = files.find(f => f.fieldname === 'coverDocument');
    if (docFile) {
        updateDocumentDto.link = `/public/documents/${docFile.filename}`;
      }
    return this.documentsService.update(id, updateDocumentDto)
  }



  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.documentsService.remove(id);
  }

 
}
