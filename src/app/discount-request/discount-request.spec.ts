import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DiscountRequest } from './discount-request';
import { Form } from '../form';

describe('DiscountRequest', () => {
  let component: DiscountRequest;
  let fixture: ComponentFixture<DiscountRequest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiscountRequest],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();

    fixture = TestBed.createComponent(DiscountRequest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should send the current date to the service on form submission', () => {
    const formService = TestBed.inject(Form);
    const sendDateSpy = spyOn(formService, 'sendDate');

    component.sendRequest();

    expect(sendDateSpy).toHaveBeenCalledOnceWith(jasmine.any(Date));
  });

  it('should display the number of days returned by the service after submit', async () => {
    const formService = TestBed.inject(Form);
    spyOn(formService, 'sendDate').and.returnValue(42);

    fixture.nativeElement.querySelector('button').click();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain(
      'עברו 42 ימים מאז התאריך האחרון להגשת הטפסים'
    );
  });
});