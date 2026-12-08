import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TaskStatus } from '../task.model.js';

export class GetTasksFilterDto {
  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  search?: string;
}
