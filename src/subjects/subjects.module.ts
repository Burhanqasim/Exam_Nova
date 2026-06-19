import { Module } from '@nestjs/common';
import { SubjectsService } from './providers/subjects.service';
import { SubjectsController } from './subjects.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Subject, SubjectSchema } from './schema/subjects.schema';
import { Chapter, ChapterSchema } from 'src/chapters/schema/chapters.schema';
import { Mcq, McqSchema } from 'src/mcqs/schema/mcqs.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Subject.name, schema: SubjectSchema},
      {name: Chapter.name, schema: ChapterSchema},
      {name: Mcq.name, schema: McqSchema},
    ]),
  ],
  providers: [SubjectsService],
  controllers: [SubjectsController]
})
export class SubjectsModule {}
