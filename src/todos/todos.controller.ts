import {
  Body,
  Controller,
  Post,
  Req,
  UseGuards,
  Delete,
  Param,
  Get,
  Patch,
} from "@nestjs/common";
import { TodosService } from "./todos.service";
import { CreateTodoDto } from "./dto/create-todo.dto";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";
import { UpdateTodoDto } from "./dto/update-todo.dto";

@UseGuards(JwtAuthGuard)
@Controller("todos")
export class TodosController {
  constructor(private readonly todosService: TodosService) {}
  @Get()
  async getAllTodos(@Req() req) {
    const { userId } = req.user;
    return await this.todosService.getAllTodos(userId);
  }
  @Post("")
  async createTodo(@Body() createTodoDto: CreateTodoDto, @Req() req) {
    const { userId } = req.user;
    return await this.todosService.createTodo(createTodoDto, userId);
  }

  @Get(":id")
  async getTodoById(@Param("id") id: string, @Req() req) {
    const { userId } = req.user;
    return await this.todosService.getTodoById(id, userId);
  }

  @Patch(":id")
  async updateTodo(
    @Param("id") id: string,
    @Body() body: { completed: boolean },
    @Req() req
  ) {
    const { userId } = req.user;
    return await this.todosService.updateTodo(id, body, userId);
  }

  @Delete(":id")
  async deleteTodo(@Param("id") id: string, @Req() req) {
    const { userId } = req.user;
    return await this.todosService.deleteTodo(id, userId);
  }
}
