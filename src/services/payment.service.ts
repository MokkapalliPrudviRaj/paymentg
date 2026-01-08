// src/app/services/payment.service.ts
import { Injectable, signal } from '@angular/core';

export interface PaymentData {
  fromAccount: string;
  toAccount: string;
  amount: string;
  remarks: string;
}

@Injectable({ providedIn: 'root' })
export class PaymentService {
  // Use a Signal to manage payment data reactively
  private _paymentData = signal<PaymentData | null>(null);
  
  readonly paymentData = this._paymentData.asReadonly();

  setPaymentData(data: PaymentData) {
    this._paymentData.set(data);
  }

  clearPaymentData() {
    this._paymentData.set(null);
  }
}