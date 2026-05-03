"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExamService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const exam_entity_js_1 = require("../entities/exam.entity.js");
const teacher_entity_js_1 = require("../entities/teacher.entity.js");
const student_exam_entity_js_1 = require("../entities/student-exam.entity.js");
const question_bank_entity_js_1 = require("../entities/question-bank.entity.js");
const exam_question_entity_js_1 = require("../entities/exam-question.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
let ExamService = class ExamService {
    examRepository;
    teacherRepository;
    studentExamRepository;
    questionBankRepository;
    examQuestionRepository;
    subjectRepository;
    modelTestRepository;
    constructor(examRepository, teacherRepository, studentExamRepository, questionBankRepository, examQuestionRepository, subjectRepository, modelTestRepository) {
        this.examRepository = examRepository;
        this.teacherRepository = teacherRepository;
        this.studentExamRepository = studentExamRepository;
        this.questionBankRepository = questionBankRepository;
        this.examQuestionRepository = examQuestionRepository;
        this.subjectRepository = subjectRepository;
        this.modelTestRepository = modelTestRepository;
    }
    async createExam(dto, userId) {
        const teacher = await this.teacherRepository.findOne({ where: { user: { id: userId } } });
        if (!teacher)
            throw new common_1.NotFoundException('Teacher record not found');
        if (!dto.questionBankId)
            throw new common_1.BadRequestException('questionBankId is required');
        const bank = await this.questionBankRepository.findOne({
            where: { id: dto.questionBankId },
            relations: ['teacher', 'questions'],
        });
        if (!bank)
            throw new common_1.NotFoundException('Question bank not found');
        if (bank.teacher.id !== teacher.id)
            throw new common_1.ForbiddenException('You do not own this question bank');
        if (!bank.questions?.length)
            throw new common_1.BadRequestException('Selected question bank has no questions');
        let subject = null;
        let modelTest = null;
        if (dto.subjectId) {
            subject = await this.subjectRepository.findOne({ where: { id: dto.subjectId }, relations: ['teacher'] });
            if (!subject)
                throw new common_1.NotFoundException('Subject not found');
            if (subject.teacher.id !== teacher.id)
                throw new common_1.ForbiddenException('You do not own this subject');
        }
        if (dto.modelTestId) {
            modelTest = await this.modelTestRepository.findOne({ where: { id: dto.modelTestId }, relations: ['teacher'] });
            if (!modelTest)
                throw new common_1.NotFoundException('Model test not found');
            if (modelTest.teacher.id !== teacher.id)
                throw new common_1.ForbiddenException('You do not own this model test');
        }
        const exam = this.examRepository.create({
            title: dto.title,
            description: dto.description || '',
            passMark: dto.passMark ?? 0,
            status: exam_entity_js_1.ExamStatus.DRAFT,
            isFree: dto.isFree ?? true,
            price: dto.isFree === false ? Number(dto.price || 0) : 0,
            totalQuestions: bank.questions.length,
            durationMinutes: Number(dto.durationMinutes || 20),
            teacher,
            subject: subject || undefined,
            modelTest: modelTest || undefined,
        });
        const savedExam = await this.examRepository.save(exam);
        const mappings = bank.questions.map((question) => this.examQuestionRepository.create({
            exam: savedExam,
            question,
        }));
        await this.examQuestionRepository.save(mappings);
        return this.getExamById(savedExam.id, userId);
    }
    async getMyExams(userId) {
        const exams = await this.examRepository.find({
            where: { teacher: { user: { id: userId } } },
            relations: ['subject', 'modelTest', 'examQuestions'],
            order: { createdAt: 'DESC' },
        });
        return Promise.all(exams.map(async (exam) => {
            const attempts = await this.studentExamRepository.count({
                where: { exam: { id: exam.id } },
            });
            return {
                ...exam,
                attempts,
                questionCount: exam.examQuestions?.length || exam.totalQuestions || 0,
            };
        }));
    }
    async getExamById(examId, userId) {
        const exam = await this.examRepository.findOne({
            where: { id: examId, teacher: { user: { id: userId } } },
            relations: ['teacher', 'subject', 'modelTest', 'examQuestions', 'examQuestions.question'],
        });
        if (!exam)
            throw new common_1.NotFoundException('Exam not found');
        const attempts = await this.studentExamRepository.count({
            where: { exam: { id: exam.id } },
        });
        return {
            ...exam,
            attempts,
            questionCount: exam.examQuestions?.length || exam.totalQuestions || 0,
        };
    }
    async updateExam(examId, dto, userId) {
        const exam = await this.examRepository.findOne({
            where: { id: examId, teacher: { user: { id: userId } } },
            relations: ['teacher'],
        });
        if (!exam)
            throw new common_1.NotFoundException('Exam not found');
        if (dto.title !== undefined)
            exam.title = dto.title;
        if (dto.description !== undefined)
            exam.description = dto.description;
        if (dto.passMark !== undefined)
            exam.passMark = dto.passMark;
        if (dto.durationMinutes !== undefined)
            exam.durationMinutes = Number(dto.durationMinutes || 20);
        if (dto.isFree !== undefined) {
            exam.isFree = dto.isFree;
            if (dto.isFree)
                exam.price = 0;
        }
        if (dto.price !== undefined && !exam.isFree) {
            exam.price = Number(dto.price || 0);
        }
        await this.examRepository.save(exam);
        return this.getExamById(exam.id, userId);
    }
    async publishExam(examId, userId) {
        const exam = await this.examRepository.findOne({
            where: { id: examId, teacher: { user: { id: userId } } },
            relations: ['teacher'],
        });
        if (!exam)
            throw new common_1.NotFoundException('Exam not found');
        exam.status = exam_entity_js_1.ExamStatus.PUBLISHED;
        await this.examRepository.save(exam);
        return this.getExamById(exam.id, userId);
    }
    async getExamAnalytics(examId, userId) {
        const teacher = await this.teacherRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!teacher) {
            throw new common_1.NotFoundException('Teacher record not found');
        }
        const exam = await this.examRepository.findOne({
            where: { id: examId },
            relations: ['examQuestions', 'examQuestions.question'],
        });
        if (!exam) {
            throw new common_1.NotFoundException('Exam not found');
        }
        const examWithTeacher = await this.examRepository.findOne({
            where: { id: examId },
            relations: ['teacher']
        });
        if (!examWithTeacher || !examWithTeacher.teacher || examWithTeacher.teacher.id !== teacher.id) {
            throw new common_1.ForbiddenException('You do not own this exam');
        }
        const completedExams = await this.studentExamRepository.find({
            where: { exam: { id: examId }, status: student_exam_entity_js_1.StudentExamStatus.COMPLETED },
            relations: ['answers', 'answers.question'],
        });
        const totalAttempts = await this.studentExamRepository.count({
            where: { exam: { id: examId } },
        });
        const totalCompleted = completedExams.length;
        let averageScore = 0;
        let averagePercentage = 0;
        let passCount = 0;
        let failCount = 0;
        let totalRevenue = 0;
        if (totalCompleted > 0) {
            const totalScore = completedExams.reduce((sum, se) => sum + se.score, 0);
            averageScore = totalScore / totalCompleted;
            const totalPercentage = completedExams.reduce((sum, se) => {
                const percentage = (se.score / se.totalQuestions) * 100;
                return sum + percentage;
            }, 0);
            averagePercentage = totalPercentage / totalCompleted;
            if (exam.passMark !== null) {
                passCount = completedExams.filter(se => se.score >= exam.passMark).length;
                failCount = totalCompleted - passCount;
            }
            totalRevenue = completedExams.filter(se => se.isPaid).length * exam.price;
        }
        const questionWiseStats = exam.examQuestions.map(eq => {
            const questionId = eq.question.id;
            const questionText = eq.question.text;
            const responses = completedExams.flatMap(se => se.answers.filter(a => a.question.id === questionId));
            const totalAnswered = responses.length;
            const correctCount = responses.filter(a => a.isCorrect).length;
            const wrongCount = totalAnswered - correctCount;
            const correctPercentage = totalAnswered > 0 ? (correctCount / totalAnswered) * 100 : 0;
            return {
                questionId,
                questionText,
                totalAnswered,
                correctCount,
                wrongCount,
                correctPercentage,
            };
        });
        return {
            examTitle: exam.title,
            totalAttempts,
            totalCompleted,
            averageScore: Math.round(averageScore * 100) / 100,
            averagePercentage: Math.round(averagePercentage * 100) / 100,
            passCount: exam.passMark !== null ? passCount : null,
            failCount: exam.passMark !== null ? failCount : null,
            totalRevenue,
            totalRevenueInTaka: totalRevenue / 100,
            questionWiseStats,
        };
    }
};
exports.ExamService = ExamService;
exports.ExamService = ExamService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(exam_entity_js_1.Exam)),
    __param(1, (0, typeorm_1.InjectRepository)(teacher_entity_js_1.Teacher)),
    __param(2, (0, typeorm_1.InjectRepository)(student_exam_entity_js_1.StudentExam)),
    __param(3, (0, typeorm_1.InjectRepository)(question_bank_entity_js_1.QuestionBank)),
    __param(4, (0, typeorm_1.InjectRepository)(exam_question_entity_js_1.ExamQuestion)),
    __param(5, (0, typeorm_1.InjectRepository)(subject_entity_js_1.Subject)),
    __param(6, (0, typeorm_1.InjectRepository)(modeltest_entity_js_1.ModelTest)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ExamService);
//# sourceMappingURL=exam.service.js.map