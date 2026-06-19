import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Chapter } from '../schema/chapters.schema';
import { Subject } from 'src/subjects/schema/subjects.schema';
import { CreateChapterDto } from '../dto/create_chapters.dto';
import slugify from 'slugify';
import { Mcq } from 'src/mcqs/schema/mcqs.schema';

@Injectable()
export class ChaptersService {

  constructor(
    @InjectModel(Chapter.name)
    private chapterModel: Model<Chapter>,

    @InjectModel(Subject.name)
    private subjectModel: Model<Subject>,

    @InjectModel(Mcq.name)
    private readonly mcqModel: Model<Mcq>
  ) { }

  async create(createChapterDto: CreateChapterDto) {

    const subject =
      await this.subjectModel.findById(
        createChapterDto.subjectId,
      );

    if (!subject) {
      throw new NotFoundException(
        'Subject not found',
      );
    }

    const slug = slugify(
      `${subject.name}-${createChapterDto.name}`,
      {
        lower: true,
        strict: true,
      });


    return this.chapterModel.create({
      ...createChapterDto,
      slug,
    });
  }

  async findAll() {
    return this.chapterModel.find()
      .populate('subjectId');
  }

  async getChaptersBySubject(subjectId: string) {
    return this.chapterModel
      .find({ subjectId })
      .populate('subjectId')
      .exec();
  }

  async getChapterMcqs(chapterSlug: string) {
    const chapter = await this.chapterModel.findOne({
      slug: chapterSlug,
    });

    if (!chapter) {
      throw new NotFoundException('Chapter not found');
    }
    

    const mcqs = await this.mcqModel.find({
      chapterId: chapter._id.toString(),
    });

    return {
      chapter,
      mcqs,
    };
  }

}
