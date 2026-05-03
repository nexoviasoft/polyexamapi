declare class UpdateOptionDto {
    text: string;
    isCorrect: boolean;
}
export declare class UpdateQuestionDto {
    text?: string;
    options?: UpdateOptionDto[];
    solutionText?: string;
    solutionImage?: string;
}
export {};
