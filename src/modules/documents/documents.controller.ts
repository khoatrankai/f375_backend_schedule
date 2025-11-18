import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFiles } from "@nestjs/common"
import { CreateDocumentDto } from "src/dto/create-document.dto";
import { UpdateDocumentDto } from "src/dto/update-document.dto";
import { DocumentsService } from "./documents.service";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { customStorageConfig } from "src/lib/multer-upload";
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
  create(@UploadedFiles() files: Express.Multer.File[],@Body() createDocumentDto: CreateDocumentDto) {
    // console.log(createDocumentDto)
    const docFile = files.find(f => f.fieldname === 'coverDocument');
    if (docFile) {
        createDocumentDto.link = `/public/documents?id=${docFile.filename}`;
      }
    return this.documentsService.create(createDocumentDto);
  }



  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.documentsService.findOne(id);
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
        updateDocumentDto.link = `/public/documents?id=${docFile.filename}`;
      }
    return this.documentsService.update(id, updateDocumentDto)
  }



  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.documentsService.remove(id);
  }

 
}
