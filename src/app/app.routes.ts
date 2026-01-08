// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { PaymentInput } from './components/payment-input/payment-input';
import { Confirmation } from './components/confirmation/confirmation';
import { Success } from './components/success/success';

export const routes: Routes = [
  { path: '', component: PaymentInput },
  { path: 'confirmation', component: Confirmation },
  { path: 'success', component: Success },
  { path: '**', redirectTo: '' }
];