import { ModeltestService } from './modeltest.service.js';
import { CreateModeltestDto } from './dto/create-modeltest.dto.js';
import { UpdateModeltestDto } from './dto/update-modeltest.dto.js';
export declare class ModeltestController {
    private readonly modeltestService;
    constructor(modeltestService: ModeltestService);
    create(createModeltestDto: CreateModeltestDto, req: any): Promise<import("./entities/modeltest.entity.js").ModelTest>;
    findAll(req: any): Promise<import("./entities/modeltest.entity.js").ModelTest[]>;
    findAllForStudent(req: any): Promise<import("./entities/modeltest.entity.js").ModelTest[]>;
    findOneForStudent(id: string, req: any): Promise<import("./entities/modeltest.entity.js").ModelTest>;
    findOne(id: string, req: any): Promise<import("./entities/modeltest.entity.js").ModelTest>;
    update(id: string, updateModeltestDto: UpdateModeltestDto, req: any): Promise<import("./entities/modeltest.entity.js").ModelTest>;
    remove(id: string, req: any): Promise<import("./entities/modeltest.entity.js").ModelTest>;
}
