declare class OptionDto {
    text: string;
    isCorrect: boolean;
}
export declare class CreateQuestionDto {
    text: string;
    questionBankId: string;
    options: OptionDto[];
    solutionText?: string;
    solutionImage?: string;
}
export {};
