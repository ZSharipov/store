import { IsInt, Min } from 'class-validator';

export class GetUserParams {
  @IsInt({ message: 'ID должен быть целым числом' })
  @Min(1, { message: 'ID должен быть больше 0' })
  userId: number;
}
