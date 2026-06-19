import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SubjectsModule } from './subjects/subjects.module';
import { ChaptersModule } from './chapters/chapters.module';
import { McqsModule } from './mcqs/mcqs.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import databaseConfig from './config/db.config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
    }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('database.uri'),
      }),
    }),
    
    SubjectsModule, ChaptersModule, McqsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
