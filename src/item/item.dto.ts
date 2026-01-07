import { 
  IsString, 
  IsNotEmpty, 
  IsNumber, 
  Min, 
  IsOptional,
  IsPositive 
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateItemDto {
  @IsString()
  @IsNotEmpty({ message: 'Mahsulot nomi bo\'sh bo\'lmasligi kerak' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Mahsulot tavsifi bo\'sh bo\'lmasligi kerak' })
  description: string;

  @IsNumber()
  @IsPositive({ message: 'Mahsulot narxi ijobiy raqam bo\'lishi kerak' })
  price: number;

  @IsNumber()
  @Min(0, { message: 'Mahsulot miqdori manfiy bo\'lmasligi kerak' })
  quantity: number;
}

export class UpdateItemDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  price?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  quantity?: number;
}

export class QueryItemDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit?: number = 10;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  sortBy?: string = 'createdAt';

  @IsOptional()
  @IsString()
  sortOrder?: 'asc' | 'desc' = 'desc';

  @IsOptional()
  @Type(() => Boolean)
  onlyAvailable?: boolean = false;
}