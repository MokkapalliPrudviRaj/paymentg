import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentInput } from './payment-input';

describe('PaymentInput', () => {
  let component: PaymentInput;
  let fixture: ComponentFixture<PaymentInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
