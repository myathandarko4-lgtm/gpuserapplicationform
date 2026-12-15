import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

interface LookupOption {
  id: number;
  name: string;
}

@Component({
  selector: 'app-gp-user-entry',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gp-user-entry.component.html',
  styleUrls: ['./gp-user-entry.component.css'],
})
export class GpUserEntryComponent implements OnInit {
  entryForm!: FormGroup;
  isSubmitting = false;
  backendErrors: Record<string, string> = {};

  positions: LookupOption[] = [
    { id: 1, name: 'VP 4' },
    { id: 2, name: 'VP 5' },
    { id: 3, name: 'SVP 2' },
    { id: 4, name: 'SVP 3' },
    { id: 5, name: 'AVP 6' },
  ];
  departments: LookupOption[] = [
    { id: 1, name: 'IT' },
    { id: 2, name: 'Finance' },
    { id: 3, name: 'Agency Banking HQ' },
  ];
  applications: LookupOption[] = [
    { id: 1, name: 'All' },
    { id: 2, name: 'Core' },
    { id: 3, name: 'Flexcube' },
  ];
  environments: LookupOption[] = [
    { id: 1, name: 'Production' },
    { id: 2, name: 'UAT' },
  ];
  durationTypes: LookupOption[] = [
    { id: 1, name: 'Permanent' },
    { id: 2, name: 'Temporary' },
  ];
  userTypes: LookupOption[] = [{ id: 1, name: 'End User' }];
  activeStatuses: LookupOption[] = [
    { id: 1, name: 'Enable' },
    { id: 2, name: 'Disable' },
  ];

  private readonly ipv4Pattern =
    /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.setupDurationTypeListener();
  }

  get isTemporary(): boolean {
    return Number(this.entryForm.get('durationTypeId')?.value) === 2;
  }

  private initForm(): void {
    this.entryForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.maxLength(150)]],
        clientIp: [
          '',
          [Validators.required, Validators.maxLength(45), Validators.pattern(this.ipv4Pattern)],
        ],
        positionId: [null, [Validators.required]],
        staffId: ['', [Validators.required, Validators.maxLength(50)]],
        departmentId: [null, [Validators.required]],
        applicationId: [null, [Validators.required]],
        environmentId: [null, [Validators.required]],
        durationTypeId: [1, [Validators.required]], // 1 = Permanent
        userTypeId: [1, [Validators.required]], // 1 = End User
        email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
        activeStatusId: [1, [Validators.required]], // 1 = Enable
        startDate: ['', [Validators.required]],
        endDate: [''],
        deptHeadApprove: ['', [Validators.required, Validators.maxLength(150)]],
        itHeadApprove: ['', [Validators.required, Validators.maxLength(150)]],
      },
      {
        validators: [this.dateRangeValidator],
      },
    );
  }

  private setupDurationTypeListener(): void {
    const durationControl = this.entryForm.get('durationTypeId');
    const endDateControl = this.entryForm.get('endDate');

    durationControl?.valueChanges.subscribe((value: number | string) => {
      if (Number(value) === 2) {
        endDateControl?.setValidators([Validators.required]);
      } else {
        endDateControl?.clearValidators();
        endDateControl?.setValue('');
      }
      endDateControl?.updateValueAndValidity();
      this.entryForm.updateValueAndValidity();
    });
  }

  private dateRangeValidator(group: AbstractControl): ValidationErrors | null {
    const durationTypeId = Number(group.get('durationTypeId')?.value);
    const startDate = group.get('startDate')?.value;
    const endDate = group.get('endDate')?.value;

    if (durationTypeId === 2 && startDate && endDate) {
      if (endDate < startDate) {
        return { endDateBeforeStart: true };
      }
    }
    return null;
  }

  hasError(fieldName: string, errorKey?: string): boolean {
    const control = this.entryForm.get(fieldName);
    if (!control || !(control.touched || control.dirty || this.isSubmitting)) {
      return false;
    }
    if (errorKey) {
      return !!control.hasError(errorKey) || this.backendErrors[fieldName] === errorKey;
    }
    return control.invalid || !!this.backendErrors[fieldName];
  }

  onSave(): void {
    this.backendErrors = {};
    this.isSubmitting = true;

    if (this.entryForm.invalid) {
      this.entryForm.markAllAsTouched();
      this.isSubmitting = false;
      return;
    }

    const raw = this.entryForm.getRawValue();
    const payload = {
      name: raw.name?.trim(),
      clientIp: raw.clientIp?.trim(),
      positionId: Number(raw.positionId),
      staffId: raw.staffId?.trim(),
      departmentId: Number(raw.departmentId),
      applicationId: Number(raw.applicationId),
      environmentId: Number(raw.environmentId),
      durationTypeId: Number(raw.durationTypeId),
      userTypeId: Number(raw.userTypeId),
      email: raw.email?.trim(),
      activeStatusId: Number(raw.activeStatusId),
      startDate: raw.startDate,
      endDate: Number(raw.durationTypeId) === 2 && raw.endDate ? raw.endDate : null,
      deptHeadApprove: raw.deptHeadApprove?.trim(),
      itHeadApprove: raw.itHeadApprove?.trim(),
    };

    console.log('Ready to POST /api/gp-users:', payload);

    this.isSubmitting = false;
    this.router.navigate(['/list']);
  }

  onClose(): void {
    this.router.navigate(['/home']);
  }

  onCancel(): void {
    this.router.navigate(['/login']);
  }
}
