import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type McqDocument = HydratedDocument<Mcq>;

@Schema({
  timestamps: true,
})
export class Mcq {

  @Prop({
    required: true,
    trim: true,
  })
  question: string;

  @Prop({
    type: [String],
    required: true,
  })
  options: string[];

  @Prop({
    required: true,
  })
  correctAnswer: string;

  @Prop()
  explanation?: string;

  @Prop({
    type: Types.ObjectId,
    ref: 'Chapter',
    required: true,
  })
  chapterId: Types.ObjectId;
}

export const McqSchema = SchemaFactory.createForClass(Mcq);