import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { DocumentsService } from "./documents.service"
import { DocumentsController } from "./documents.controller"
import { Documents } from "src/database/entities/document.entity"
import { Users } from "src/database/entities/users.entity"
import { Groups } from "src/database/entities/group.entity"
import { Folders } from "src/database/entities/folder.entity"
@Module({
  imports: [TypeOrmModule.forFeature([Documents,Users,Groups,Folders])],
  controllers: [DocumentsController],
  providers: [DocumentsService],
})
export class DocumentsModule {}
