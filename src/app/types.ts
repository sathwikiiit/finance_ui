export interface ApiUser{
    username:string;
    phone:string;
}
export interface LoanApplication {
    id?:number;
    applicantId?: string;
    applicantName: string;
    applicantAddress: string;
    applicantAge: number;
    cibilScore: number;
    mobileNumber:string;
    applicantBusiness: string;
    mortgageDetails: string;
    loanAmount: number;
    emi_mapper_id?: number | null;
    status?: string;
    remarks?: string;
}
export interface EmiInstallment {
    installmentId: number;
    loanApprovedId: number;
    installmentSerial: number;
    amount: number;
    dueDate: string;
    paymentStatus: string;
}
export interface LoanApproved {
    applicantId: string;
    mortgageDetails: string;
    loanAmount: number;
    emi_mapper_id: number | null;
    startDate:Date
}
export interface applicant{
    applicantId: string;
    applicationId:number;
    applicantName: string;
    applicantAddress: string;
    applicantAge: number;
    cibilScore: number;
    applicantBusiness: string;
}
