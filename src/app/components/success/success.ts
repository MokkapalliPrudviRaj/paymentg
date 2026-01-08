

// src/app/components/success.component.ts
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentService } from '../../../services/payment.service';
import { LucideAngularModule, CheckCircle2, Download, Home } from 'lucide-angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [LucideAngularModule, CommonModule],
  templateUrl: './success.html',
  styleUrls: ['./success.scss'],
})
export class Success {
  private router = inject(Router);
  private paymentService = inject(PaymentService);

  // Icon references for template
  CheckCircle2 = CheckCircle2;
  Download = Download;
  Home = Home;

  // Accessing the read-only signal from the service
  paymentData = this.paymentService.paymentData;
  
  transactionId = `TXN${Date.now()}${Math.floor(Math.random() * 1000)}`;
  transactionDate = new Date().toLocaleString();

  constructor() {
    // Redirect to home if no payment data exists (e.g., direct URL access)
    if (!this.paymentData()) {
      this.router.navigate(['/']);
    }
  }

  get displayRemarks(): string {
    return this.paymentData()?.remarks.trim() || 'No Remarks';
  }

  handleNewPayment() {
    this.paymentService.clearPaymentData();
    this.router.navigate(['/']);
  }

  handleDownloadReceipt() {
    alert('Receipt download functionality would be implemented here');
  }
}