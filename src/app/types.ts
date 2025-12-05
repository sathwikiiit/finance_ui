export interface ApiUser{
    username: string;
    password: string; 
    phone?: string;
    email?:string;
    address?:string;
    firstName?:string;
    lastName?:string;
}

export interface LoanApplication {
    applicantId?: string;
    applicationId?:string;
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
    applicationId:string;
    installmentSerial: number;
    emi:number;
    dueDate: string;
    paymentStatus: string;
}
export interface LoanApproved {
    applicantId: string;
    applicationId:string;
    mortgageDetails: string;
    loanAmount: number;
    emiMapperId: number | null;
    startDate:Date
}
export interface applicant{
    applicantId: string;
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
  applicationId: string;
  installmentSerial: number;
  paymentData: PaymentData;
}
export interface paymentStatus{
    paymentStatus: string,
    paymentRef: string,
    amount: number,
    remarks: string
}
