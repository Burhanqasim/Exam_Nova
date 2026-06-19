import { Body, Controller, Get, Post } from '@nestjs/common';
import { ChaptersService } from './providers/chapters.service';
import { CreateChapterDto } from './dto/create_chapters.dto';
import { Param } from '@nestjs/common';



@Controller('chapters')
export class ChaptersController {

  constructor(
    private readonly chaptersService: ChaptersService,
  ) {}

  @Post()
  create(
    @Body() createChapterDto: CreateChapterDto,
  ) {
    return this.chaptersService.create(
      createChapterDto,
    );
  }

  @Get()
  findAll() {
    return this.chaptersService.findAll();
  }

  @Get('/subject/:subjectId')
async getChaptersBySubject(
  @Param('subjectId') subjectId: string,
) {
  return this.chaptersService.getChaptersBySubject(
    subjectId,
  );
}

  @Get(':chapterSlug/mcqs')
  async getChapterMcqs(@Param('chapterSlug') chapterSlug: string) {
    return this.chaptersService.getChapterMcqs(chapterSlug);
  }

}
