import { Body, Controller, Get, Post } from '@nestjs/common';
import { McqsService } from './providers/mcqs.service';
import { CreateMcqDto } from './dto/create_mcqs.dto';
import { CreateManyMcqsDto } from './dto/create_many_mcqs.dto';


@Controller('mcqs')
export class McqsController {

  constructor(
    private readonly mcqsService: McqsService,
  ) {}

  // @Post()
  // create(
  //   @Body() createMcqDto: CreateMcqDto,
  // ) {
  //   return this.mcqsService.create(
  //     createMcqDto,
  //   );
  // }

  @Get()
  findAll() {
    return this.mcqsService.findAll();
  }

   @Post('many')
  createMany(
    @Body() dto: CreateManyMcqsDto,
  ) {
    return this.mcqsService.createMany(dto);
  }
}
