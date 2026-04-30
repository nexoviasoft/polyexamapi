import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { QuestionBankModule } from './question-bank/question-bank.module.js';
import { QuestionModule } from './question/question.module.js';
import { ExamModule } from './exam/exam.module.js';
import { StudentExamModule } from './student-exam/student-exam.module.js';
import { PaymentModule } from './payment/payment.module.js';
import { CandidatetypeModule } from './candidatetype/candidatetype.module';
import { ExamtypeModule } from './examtype/examtype.module';
import { SubjectModule } from './subject/subject.module';
import { ChapterModule } from './chapter/chapter.module';
import { ModeltestModule } from './modeltest/modeltest.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: 'postgresql://neondb_owner:npg_1CpNPOV6sFIM@ep-restless-shape-a4u7tw4v-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    AuthModule,
    QuestionBankModule,
    QuestionModule,
    ExamModule,
    StudentExamModule,
    PaymentModule,
    CandidatetypeModule,
    ExamtypeModule,
    SubjectModule,
    ChapterModule,
    ModeltestModule,
    AdminModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
