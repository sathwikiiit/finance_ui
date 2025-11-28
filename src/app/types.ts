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
    emiMapperId?: number | null;
    status?: string;
    remarks?: string;
}
export interface EmiInstallment {
    installmentId: number;
    applicantId: string;
    applicationId:number;
    installmentSerial: number;
    emi:number;
    dueDate: string;
    paymentStatus: string;
}
export interface LoanApproved {
    applicantId: string;
    id:number,
    mortgageDetails: string;
    loanAmount: number;
    emiMapperId: number | null;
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
export type PaymentMethod = 'UPI' | 'CARD' | 'WALLET';

export interface PaymentData {
  paymentMethod: PaymentMethod;
  upiId: string | null;
  cardNumber: string | null;
  mobileNumber: string | null;
  otp: string | null;
  cvv: string | null;
}

export interface EmiPaymentRequest {
  applicantId: string;
  installmentSerial: number;
  paymentData: PaymentData;
}
export interface paymentStatus{
    paymentStatus: string,
    paymentRef: string,
    amount: number,
    remarks: string
}
