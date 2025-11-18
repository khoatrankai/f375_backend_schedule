import { Module } from "@nestjs/common"
import { TypeOrmModule } from "@nestjs/typeorm"
import { UsersService } from "./users.service"
import { UsersController } from "./users.controller"
import { Users } from "src/database/entities/users.entity"
import { Groups } from "src/database/entities/group.entity"

@Module({
  imports: [TypeOrmModule.forFeature([Users,Groups])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
