import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateTodoDto } from "./dto/create-todo.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Todo } from "./entities/todo.entity";
import { Repository } from "typeorm";
import { UpdateTodoDto } from "./dto/update-todo.dto";

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo) private readonly todoRepository: Repository<Todo>
  ) {}
  async createTodo(createTodoDto: CreateTodoDto, userId: string) {
    const newTodo = this.todoRepository.create({
      ...createTodoDto,
      userId,
    });
    return await this.todoRepository.save(newTodo);
  }

  async deleteTodo(todoId: string, userId: string) {
    const todo = await this.getTodoById(todoId, userId);

    await this.todoRepository.delete({ id: todoId });

    return {
      message: "The todo was succesfully deleted",
    };
  }

  async updateTodo(
    todoId: string,
    body: { completed: boolean },
    userId: string
  ) {
    const todo = await this.getTodoById(todoId, userId);

    todo.completed = body.completed;

    return this.todoRepository.save(todo);
  }

  async getTodoById(todoId: string, userId: string) {
    const todo = await this.todoRepository.findOne({ where: { id: todoId } });
    if (!todo) throw new NotFoundException("This todo does not exist");
    if (todo.userId !== userId) {
      throw new ForbiddenException("You are not allowed to access this todo");
    }
    return todo;
  }
  async getAllTodos(userId: string) {
    const todos = await this.todoRepository.find({ where: { userId } });
    return todos;
  }
}
