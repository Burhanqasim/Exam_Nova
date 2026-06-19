import { Module } from '@nestjs/common';
import { McqsService } from './providers/mcqs.service';
import { McqsController } from './mcqs.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Mcq, McqSchema } from './schema/mcqs.schema';
import { Chapter, ChapterSchema } from 'src/chapters/schema/chapters.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Mcq.name,
        schema: McqSchema,
      },
      {
        name: Chapter.name,
        schema: ChapterSchema,
      },
    ]),
  ],
  providers: [McqsService],
  controllers: [McqsController]
})
export class McqsModule {}
