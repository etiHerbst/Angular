import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Form } from './form';

describe('Form', () => {
  let service: Form;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()]
    });
    service = TestBed.inject(Form);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should log the number of full days since the last request date', () => {
    const logSpy = spyOn(console, 'log');
    service.lastDateforRequest = new Date('2023-01-01T00:00:00Z');

    service.sendDate(new Date('2023-01-03T12:00:00Z'));

    expect(logSpy).toHaveBeenCalledWith(2);
  });
});
