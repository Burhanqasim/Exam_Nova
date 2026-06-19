import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Mcq } from '../schema/mcqs.schema';
import { Chapter } from 'src/chapters/schema/chapters.schema';
import { CreateMcqDto } from '../dto/create_mcqs.dto';
import { CreateManyMcqsDto } from '../dto/create_many_mcqs.dto';


@Injectable()
export class McqsService {

  constructor(
    @InjectModel(Mcq.name)
    private mcqModel: Model<Mcq>,

    @InjectModel(Chapter.name)
    private chapterModel: Model<Chapter>,
  ) {}

  // async create(createMcqDto: CreateMcqDto) {

  //   const chapter =
  //     await this.chapterModel.findById(
  //       createMcqDto.chapterId,
  //     );

  //   if (!chapter) {
  //     throw new NotFoundException(
  //       'Chapter not found',
  //     );
  //   }

  //   return this.mcqModel.create(
  //     createMcqDto,
  //   );
  // }

  async findAll() {
    return this.mcqModel.find()
      .populate('chapterId');
  }

   async createMany(dto: CreateManyMcqsDto) {
    // 1. Chapter verify karo
    const chapter = await this.chapterModel.findById(
      dto.chapterId,
    );

    if (!chapter) {
      throw new NotFoundException(
        'Chapter not found',
      );
    }

    // 2. MCQs ko prepare karo
    const mcqs = dto.mcqs.map((mcq) => ({
      ...mcq,
      chapterId: dto.chapterId,
    }));

    // 3. Bulk insert
    return this.mcqModel.insertMany(mcqs);
  }

}
