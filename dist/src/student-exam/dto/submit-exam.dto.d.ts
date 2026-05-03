export declare class AnswerItemDto {
    questionId: string;
    selectedOptionId: string;
}
export declare class SubmitExamDto {
    studentExamId: string;
    timeTakenSeconds: number;
    answers: AnswerItemDto[];
}
