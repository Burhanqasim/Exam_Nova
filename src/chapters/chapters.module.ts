import { Module } from '@nestjs/common';
import { ChaptersService } from './providers/chapters.service';
import { ChaptersController } from './chapters.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Chapter, ChapterSchema } from './schema/chapters.schema';
import { Subject, SubjectSchema } from 'src/subjects/schema/subjects.schema';
import { Mcq, McqSchema } from 'src/mcqs/schema/mcqs.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Chapter.name, schema: ChapterSchema},
      {name: Subject.name, schema: SubjectSchema},
      {name: Mcq.name, schema: McqSchema},

    ]),
  ],
  providers: [ChaptersService],
  controllers: [ChaptersController]
})
export class ChaptersModule {}
