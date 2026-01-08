// src/app/components/payment-input.component.ts
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';
import { LucideAngularModule, CreditCard, ArrowRight } from 'lucide-angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment-input',
  standalone: true,
  imports: [ReactiveFormsModule, LucideAngularModule, CommonModule],
  templateUrl: './payment-input.html'
})
export class PaymentInput {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private paymentService = inject(PaymentService);

  readonly staticFromAccount = '1234567890123456';

  // Icon references for template
  CreditCard = CreditCard;
  ArrowRight = ArrowRight;

  paymentForm = this.fb.group({
    fromAccount: [{ value: this.staticFromAccount, disabled: true }],
    toAccount: ['', [Validators.required, Validators.pattern(/^[0-9]{12,16}$/)]],
    amount: ['', [Validators.required, Validators.pattern(/^[0-9]{1,8}(\.[0-9]{1,2})?$/)]],
    remarks: ['']
  });

  onSubmit() {
    if (this.paymentForm.valid) {
      this.paymentService.setPaymentData(this.paymentForm.getRawValue() as any);
      this.router.navigate(['/confirmation']);
    }
  }
}