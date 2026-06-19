import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { SubjectsService } from './providers/subjects.service';
import { CreateSubjectDto } from './dto/create_subject.dto';


@Controller('subjects')
export class SubjectsController {

  constructor(
    private readonly subjectsService: SubjectsService,
  ) {}

  @Post()
  create(
    @Body() createSubjectDto: CreateSubjectDto,
  ) {
    return this.subjectsService.create(
      createSubjectDto,
    );
  }

  @Get()
  findAll() {
    return this.subjectsService.findAll();
  }

    @Get(':subjectSlug/:chapterSlug/mcq')
  getMcqsBySubjectAndChapter(
    @Param('subjectSlug')
    subjectSlug: string,

    @Param('chapterSlug')
    chapterSlug: string,
  ) {
    return this.subjectsService.getSubjectChapterMcqs(
      subjectSlug,
      chapterSlug,
    );
  }

}
