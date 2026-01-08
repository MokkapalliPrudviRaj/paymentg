import { Component, inject, signal, effect, ElementRef, viewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';
import { LucideAngularModule, ShieldCheck, CheckCircle, ArrowLeft } from 'lucide-angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [LucideAngularModule, FormsModule],
  templateUrl: './confirmation.html',
  styleUrls: ['./confirmation.scss'],
})
export class Confirmation {
  router = inject(Router);
  paymentService = inject(PaymentService);

  // Icon references for template
  ShieldCheck = ShieldCheck;
  CheckCircle = CheckCircle;
  ArrowLeft = ArrowLeft;
  
  otp = signal(['', '', '', '', '', '']);
  error = signal('');
  
  // Get references to OTP inputs for auto-focus
  otpInputs = viewChildren<ElementRef>('otpInput');

  constructor() {
    // Security redirect if data is missing
    effect(() => {
      if (!this.paymentService.paymentData()) {
        this.router.navigate(['/']);
      }
    });
  }

  handleOtpChange(index: number, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    if (/^[0-9]?$/.test(value)) {
      const currentOtp = [...this.otp()];
      currentOtp[index] = value;
      this.otp.set(currentOtp);
      this.error.set('');

      if (value && index < 5) {
        this.otpInputs()[index + 1].nativeElement.focus();
      }
    }
  }

  handleKeyDown(index: number, event: KeyboardEvent) {
    if (event.key === 'Backspace' && !this.otp()[index] && index > 0) {
      this.otpInputs()[index - 1].nativeElement.focus();
    }
  }

  confirmPayment() {
    if (this.otp().join('').length === 6) {
      this.router.navigate(['/success']);
    } else {
      this.error.set('Please enter complete 6-digit OTP');
    }
  }
}