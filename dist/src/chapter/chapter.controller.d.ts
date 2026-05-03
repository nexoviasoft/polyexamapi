import { ChapterService } from './chapter.service.js';
import { CreateChapterDto } from './dto/create-chapter.dto.js';
import { UpdateChapterDto } from './dto/update-chapter.dto.js';
export declare class ChapterController {
    private readonly chapterService;
    constructor(chapterService: ChapterService);
    create(createChapterDto: CreateChapterDto, req: any): Promise<import("./entities/chapter.entity.js").Chapter>;
    findAll(req: any): Promise<import("./entities/chapter.entity.js").Chapter[]>;
    findOne(id: string, req: any): Promise<import("./entities/chapter.entity.js").Chapter>;
    update(id: string, updateChapterDto: UpdateChapterDto, req: any): Promise<import("./entities/chapter.entity.js").Chapter>;
    remove(id: string, req: any): Promise<import("./entities/chapter.entity.js").Chapter>;
}
