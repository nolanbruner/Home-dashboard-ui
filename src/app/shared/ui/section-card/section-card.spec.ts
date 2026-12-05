import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SectionCard } from './section-card';

describe('SectionCard', () => {
  let fixture: ComponentFixture<SectionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionCard],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(SectionCard);
  });

  it('shows title', () => {
    fixture.componentRef.setInput('title', 'Calendar');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Calendar');
  });

  it('shows view all link when provided', () => {
    fixture.componentRef.setInput('title', 'Tasks');
    fixture.componentRef.setInput('viewAllLink', '/tasks');
    fixture.detectChanges();
    const link = fixture.nativeElement.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/tasks');
  });
});
