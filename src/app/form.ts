import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Form {
  

  language: string= 'he';
  lastDateforRequest: Date = new Date('2026-01-01');

  returnLanguage(): string {
    return this.language;
  }
  returnLastDateforRequest(): Date {
    return this.lastDateforRequest;
  }
  sendDate(currentDate: Date): number {
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    const daysPassed = Math.floor(
      (currentDate.getTime() - this.lastDateforRequest.getTime()) / millisecondsPerDay
    );

    console.log(daysPassed);
    return daysPassed;
  }
}