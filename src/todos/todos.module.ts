import { Module } from "@nestjs/common";
import { TodosService } from "./todos.service";
import { TodosController } from "./todos.controller";
import { AuthModule } from "src/auth/auth.module";
import { UserModule } from "src/user/user.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Todo } from "./entities/todo.entity";

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([Todo]), UserModule],
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
