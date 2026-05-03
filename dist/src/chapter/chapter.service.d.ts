import { Repository } from 'typeorm';
import { Chapter } from './entities/chapter.entity.js';
import { CreateChapterDto } from './dto/create-chapter.dto.js';
import { UpdateChapterDto } from './dto/update-chapter.dto.js';
import { Subject } from '../subject/entities/subject.entity.js';
import { Candidatetype } from '../candidatetype/entities/candidatetype.entity.js';
import { Teacher } from '../entities/teacher.entity.js';
export declare class ChapterService {
    private readonly chapterRepository;
    private readonly subjectRepository;
    private readonly candidateTypeRepository;
    private readonly teacherRepository;
    constructor(chapterRepository: Repository<Chapter>, subjectRepository: Repository<Subject>, candidateTypeRepository: Repository<Candidatetype>, teacherRepository: Repository<Teacher>);
    create(createChapterDto: CreateChapterDto, userId: string): Promise<Chapter>;
    findAll(userId: string): Promise<Chapter[]>;
    findOne(id: string, userId: string): Promise<Chapter>;
    update(id: string, updateChapterDto: UpdateChapterDto, userId: string): Promise<Chapter>;
    remove(id: string, userId: string): Promise<Chapter>;
}
