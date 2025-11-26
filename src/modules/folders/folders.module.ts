import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { Users } from "src/database/entities/users.entity"
import { Groups } from "src/database/entities/group.entity"
import { FoldersController } from "./folders.controller"
import { FoldersService } from "./folders.service"
import { Folders } from "src/database/entities/folder.entity"
import { FolderGroup } from "src/database/entities/folder_group.entity"
@Module({
  imports: [TypeOrmModule.forFeature([Folders,Users,Groups,FolderGroup])],
  controllers: [FoldersController],
  providers: [FoldersService],
})
export class FoldersModule {}
