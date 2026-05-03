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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Payment = exports.PaymentStatus = exports.PaymentProvider = exports.PaymentMethod = void 0;
const typeorm_1 = require("typeorm");
const student_entity_js_1 = require("./student.entity.js");
const exam_entity_js_1 = require("./exam.entity.js");
const teacher_entity_js_1 = require("./teacher.entity.js");
const subject_entity_js_1 = require("../subject/entities/subject.entity.js");
const modeltest_entity_js_1 = require("../modeltest/entities/modeltest.entity.js");
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["BKASH"] = "bkash";
    PaymentMethod["NAGAD"] = "nagad";
})(PaymentMethod || (exports.PaymentMethod = PaymentMethod = {}));
var PaymentProvider;
(function (PaymentProvider) {
    PaymentProvider["MANUAL"] = "manual";
    PaymentProvider["GATEWAY"] = "gateway";
})(PaymentProvider || (exports.PaymentProvider = PaymentProvider = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["PENDING"] = "pending";
    PaymentStatus["SUCCESS"] = "success";
    PaymentStatus["FAILED"] = "failed";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
let Payment = class Payment {
    id;
    student;
    exam;
    subject;
    modelTest;
    teacher;
    method;
    provider;
    transactionId;
    senderNumber;
    totalAmount;
    teacherAmount;
    platformAmount;
    selectedExamIds;
    status;
    rejectionReason;
    approvedBy;
    approvedAt;
    createdAt;
};
exports.Payment = Payment;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Payment.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => student_entity_js_1.Student),
    __metadata("design:type", student_entity_js_1.Student)
], Payment.prototype, "student", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => exam_entity_js_1.Exam, { nullable: true }),
    __metadata("design:type", exam_entity_js_1.Exam)
], Payment.prototype, "exam", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => subject_entity_js_1.Subject, { nullable: true }),
    __metadata("design:type", subject_entity_js_1.Subject)
], Payment.prototype, "subject", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => modeltest_entity_js_1.ModelTest, { nullable: true }),
    __metadata("design:type", modeltest_entity_js_1.ModelTest)
], Payment.prototype, "modelTest", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => teacher_entity_js_1.Teacher),
    __metadata("design:type", teacher_entity_js_1.Teacher)
], Payment.prototype, "teacher", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: PaymentMethod,
    }),
    __metadata("design:type", String)
], Payment.prototype, "method", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: PaymentProvider,
        default: PaymentProvider.MANUAL,
    }),
    __metadata("design:type", String)
], Payment.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], Payment.prototype, "transactionId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Payment.prototype, "senderNumber", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Payment.prototype, "totalAmount", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Payment.prototype, "teacherAmount", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Payment.prototype, "platformAmount", void 0);
__decorate([
    (0, typeorm_1.Column)('simple-array', { nullable: true }),
    __metadata("design:type", Array)
], Payment.prototype, "selectedExamIds", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: PaymentStatus,
        default: PaymentStatus.PENDING,
    }),
    __metadata("design:type", String)
], Payment.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Payment.prototype, "rejectionReason", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], Payment.prototype, "approvedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], Payment.prototype, "approvedAt", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Payment.prototype, "createdAt", void 0);
exports.Payment = Payment = __decorate([
    (0, typeorm_1.Entity)()
], Payment);
//# sourceMappingURL=payment.entity.js.map