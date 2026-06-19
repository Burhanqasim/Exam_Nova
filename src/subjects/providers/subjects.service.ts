import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Subject } from '../schema/subjects.schema';
import { CreateSubjectDto } from '../dto/create_subject.dto';
import { Chapter } from 'src/chapters/schema/chapters.schema';
import { Mcq } from 'src/mcqs/schema/mcqs.schema';

@Injectable()
export class SubjectsService {

  constructor(
    @InjectModel(Subject.name)
    private subjectModel: Model<Subject>,
    @InjectModel(Chapter.name)
    private readonly chapterModel: Model<Chapter>,
    @InjectModel(Mcq.name)
    private readonly mcqModel: Model<Mcq>,
  ) { }

  async create(createSubjectDto: CreateSubjectDto) {
    return this.subjectModel.create(createSubjectDto);
  }

  async findAll() {
    return this.subjectModel.find();
  }

  async getSubjectChapter(
    subjectSlug: string,
    chapterSlug: string,
  ) {
    const subject = await this.subjectModel.findOne({
      slug: subjectSlug,
    });

    if (!subject) {
      throw new NotFoundException(
        'Subject not found',
      );
    }

    const chapter = await this.chapterModel.findOne({
      slug: chapterSlug,
      subjectId: subject._id,
    });

    if (!chapter) {
      throw new NotFoundException(
        'Chapter not found',
      );
    }

    return {
      subject,
      chapter,
    };
  }

  async getSubjectChapterMcqs(
    subjectSlug: string,
    chapterSlug: string,
  ) {
    const subject = await this.subjectModel.findOne({
      slug: subjectSlug,
    });

    console.log('subjectSlug:', subjectSlug);
    console.log('chapterSlug:', chapterSlug);
    console.log('subject:', subject);
    console.log('subject._id:', subject._id);
    console.log(typeof subject._id);
    console.log(await this.chapterModel.find());


    if (!subject) {
      throw new NotFoundException(
        'Subject not found',
      );
    }



    const chapter = await this.chapterModel.findOne({
      slug: chapterSlug,
      subjectId: subject._id.toString(),
    });

    if (!chapter) {
      throw new NotFoundException(
        'Chapter not found',
      );
    }

    const mcqs = await this.mcqModel.find({
      chapterId: chapter._id.toString(),
    });


    return {
      subject,
      chapter,
      mcqs,
    };
  }
}
