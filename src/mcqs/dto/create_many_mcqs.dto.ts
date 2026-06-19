import { CreateMcqDto } from "./create_mcqs.dto";
import {
    ArrayNotEmpty,
    IsArray,
    IsMongoId,
    IsNotEmpty,
    ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';


export class CreateManyMcqsDto {
    @IsNotEmpty()
    @IsMongoId()
    chapterId: string;

    @IsArray()
    @ArrayNotEmpty()
    @ValidateNested({ each: true })
    @Type(() => CreateMcqDto)
    mcqs: CreateMcqDto[];
}