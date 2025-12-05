import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoanApplication } from '../../types';
import { UserService } from '../../services/user-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loan',
  imports:[FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './apply-loan.html',
  styleUrls: ['./apply-loan.css']
})
export class ApplyLoan implements OnInit {

  loanForm!: FormGroup;
  emiMapperId: number | null = null;
  selectedEmi: { interestRate: number; installments: number; type: string } | null = null;

  constructor(private fb: FormBuilder,private userService:UserService,private router:Router) {}

  ngOnInit(): void {

    this.loanForm = this.fb.group({
      // Applicant
      applicantName: ['', [Validators.required, this.noColonValidator]],
      applicantAge: ['', [Validators.required, Validators.min(18), Validators.max(100)]],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      loanAmount: ['', [Validators.required, Validators.min(1000)]],

      // Address
      hno:[''],
      city:[''],
      mandal:[''],
      district:[''],
      pincode:['',[Validators.required,Validators.pattern(/^\d{6}$/)]],

      // Business
      applicantBusinessType: ['', Validators.required],
      applicantBusinessName: ['', this.noColonValidator],
      applicantBusinessExperience: [''],
      applicantBusinessDescription: ['', this.noColonValidator],

      // Mortgage
      mortgageType: ['', Validators.required],

      // Vehicle
      vehicleMake: ['', this.noColonValidator],
      vehicleModel: ['', this.noColonValidator],
      vehicleYear: [''],
      vehicleRegNumber: ['', this.noColonValidator],
      vehicleDescription: ['', this.noColonValidator],

      // Property
      propertyAddress: ['', this.noColonValidator],
      propertyType: [''],
      propertyValue: [''],
      propertyDocNumber: ['', this.noColonValidator],
      propertyDescription: ['', this.noColonValidator],

      // Other
      otherDescription: ['', this.noColonValidator],
      otherValue: [''],

      // CIBIL
      cibilScore: ['', [Validators.required, Validators.min(300), Validators.max(900)]],
      emiMapperId:['',Validators.required]
    });

    // Dynamic validators
    this.loanForm.get('emiMapperId')?.valueChanges.subscribe(v=>{this.selectedEmi = v ? this.userService.emiMapper[v] : null;})
    this.loanForm.get('applicantBusinessType')?.valueChanges.subscribe(v => this.updateBusinessValidators(v));
    this.loanForm.get('mortgageType')?.valueChanges.subscribe(v => this.updateMortgageValidators(v));
    this.prefill()
  }

  // ============ Helper to block colon ":" ============
  noColonValidator(control: AbstractControl) {
    const invalid = control.value && control.value.includes(':');
    return invalid ? { colonNotAllowed: true } : null;
  }

  // Easily get form control
  f(name: string) {
    return this.loanForm.get(name)!;
  }

  // ============ BUSINESS VALIDATION ================
  updateBusinessValidators(type: string) {
    const name = this.f('applicantBusinessName');
    const exp = this.f('applicantBusinessExperience');
    const desc = this.f('applicantBusinessDescription');

    name.clearValidators();
    exp.clearValidators();
    desc.clearValidators();

    if (type !== 'No Business') {
      exp.setValidators([Validators.required, Validators.min(0), Validators.max(60)]);
      desc.setValidators([Validators.required, this.noColonValidator]);
    }

    if (['Retail','Service','Manufacturing','Other'].includes(type)) {
      name.setValidators([Validators.required, this.noColonValidator]);
    }

    name.updateValueAndValidity();
    exp.updateValueAndValidity();
    desc.updateValueAndValidity();
  }

  // ============ MORTGAGE VALIDATION ================
  updateMortgageValidators(type: string) {

    const vehicle = ['vehicleMake','vehicleModel','vehicleYear','vehicleRegNumber','vehicleDescription'];
    const property = ['propertyAddress','propertyType','propertyValue','propertyDocNumber','propertyDescription'];
    const other = ['otherDescription','otherValue'];

    // Clear all validators
    [...vehicle, ...property, ...other].forEach(x => this.f(x).clearValidators());

    if (type === 'Vehicle') {
      ['vehicleMake','vehicleModel','vehicleYear','vehicleRegNumber','vehicleDescription']
      .forEach(x => this.f(x).setValidators([Validators.required, this.noColonValidator]));
    }

    if (type === 'Property') {
      ['propertyAddress','propertyType','propertyValue','propertyDocNumber','propertyDescription']
      .forEach(x => this.f(x).setValidators([Validators.required, this.noColonValidator]));
    }

    if (type === 'Other') {
      this.f('otherDescription').setValidators([Validators.required, this.noColonValidator]);
      this.f('otherValue').setValidators([Validators.required]);
    }

    [...vehicle, ...property, ...other].forEach(x => this.f(x).updateValueAndValidity());
  }

  buildBusinessString(v: any): string {
    const type = v.applicantBusinessType;

    if (type === 'No Business') return "No Business";
    if (type === 'Self-employed')
      return `Self-employed:${v.applicantBusinessExperience}:${v.applicantBusinessDescription}`;

    return `${type}:${v.applicantBusinessName}:${v.applicantBusinessExperience}:${v.applicantBusinessDescription}`;
  }

  buildMortgageString(v: any): string {
    switch (v.mortgageType) {

      case 'Vehicle':
        return `Vehicle:${v.vehicleMake}:${v.vehicleModel}:${v.vehicleYear}:${v.vehicleRegNumber}:${v.vehicleDescription}`;

      case 'Property':
        return `Property:${v.propertyAddress}:${v.propertyType}:${v.propertyValue}:${v.propertyDocNumber}:${v.propertyDescription}`;

      case 'Other':
        return `Other:${v.otherDescription}:${v.otherValue}`;

      default:
        return "No Mortgage";
    }
  }
  buildAddressString(v:any):string{
    return `H.No: ${v.hno}, City/Town/Village: ${v.city}, Mandal: ${v.mandal}, District: ${v.district}, Pincode:${v.pincode}`
  }

  onSubmit() {
    if (this.loanForm.invalid) {
      this.loanForm.markAllAsTouched();
      alert("Fill all the details")
      return;
    }

    const v = this.loanForm.getRawValue();

    const payload:LoanApplication = {
      applicantName: v.applicantName,
      applicantAge: v.applicantAge,
      mobileNumber: v.mobileNumber,
      loanAmount: v.loanAmount,
      applicantAddress:this.buildAddressString(v),
      applicantBusiness: this.buildBusinessString(v),
      mortgageDetails: this.buildMortgageString(v),
      cibilScore: v.cibilScore,
      emiMapperId:v.emiMapperId
    };

    console.log("FINAL PAYLOAD", payload);
    this.userService.applyLoan(payload).subscribe(
      {
        next:(val)=>{
          alert("Successfully Applied: "+val.applicationId)
          this.router.navigate(['/user'])
        }
      }
    )
  }
  get emiKeys(): string[] {
    return Object.keys(this.userService.emiMapper);
  }
  prefill(){
    this.userService.getApplicant().subscribe({
      next:(val)=>{
        this.loanForm.get('applicantName')?.setValue(val.applicantName);
        this.loanForm.get('applicantAge')?.setValue(val.applicantAge)
        this.loanForm.get('cibilScore')?.setValue(val.cibilScore)
        this.loanForm.get('applicantName')?.disable()
        this.loanForm.get('applicantAge')?.disable()
        this.loanForm.get('cibilScore')?.disable()
        this.buildBusinessForm(val.applicantBusiness)
      },
      error:(e) =>{
      }
    })
  }
  buildBusinessForm(businessStr: string) {
    if (businessStr === "No Business") {
      this.loanForm.patchValue({
        applicantBusinessType: "No Business",
        applicantBusinessName: '',
        applicantBusinessExperience: '',
        applicantBusinessDescription: ''
      });
      return;
    }
  
    const [type, ...rest] = businessStr.split(':');
  
    if (type === "Self-employed") {
      const [experience = '', description = ''] = rest;
      this.loanForm.patchValue({
        applicantBusinessType: type,
        applicantBusinessName: '',
        applicantBusinessExperience: experience,
        applicantBusinessDescription: description
      });
      return;
    }
  
    // Retail / Service / Manufacturing / Other
    const [name = '', experience = '', description = ''] = rest;
    this.loanForm.patchValue({
      applicantBusinessType: type,
      applicantBusinessName: name,
      applicantBusinessExperience: experience,
      applicantBusinessDescription: description
    });
  }
}
