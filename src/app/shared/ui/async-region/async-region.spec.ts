import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AsyncRegion } from './async-region';

@Component({
  imports: [AsyncRegion],
  template: `
    <test-async-region
      [loading]="loading"
      [error]="error"
      [isEmpty]="isEmpty"
      [emptyMessage]="emptyMessage"
      (retry)="retried = true"
    >
      <span id="content">ok</span>
    </test-async-region>
  `,
})
class Host {
  loading = false;
  error: string | undefined;
  isEmpty = false;
  emptyMessage = 'Empty';
  retried = false;
}

describe('AsyncRegion', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
  });

  it('shows spinner when loading', () => {
    fixture.componentInstance.loading = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('p-progressspinner')).toBeTruthy();
  });

  it('shows retry on error', () => {
    fixture.componentInstance.error = 'Failed';
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Failed');
    const button = fixture.nativeElement.querySelector('button');
    button?.click();
    expect(fixture.componentInstance.retried).toBe(true);
  });

  it('shows empty message', () => {
    fixture.componentInstance.isEmpty = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Empty');
  });

  it('projects content on success', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#content')).toBeTruthy();
  });
});
