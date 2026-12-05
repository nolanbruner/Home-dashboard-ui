import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  let fixture: ComponentFixture<EmptyState>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [EmptyState] }).compileComponents();
    fixture = TestBed.createComponent(EmptyState);
  });

  it('renders message', () => {
    fixture.componentRef.setInput('message', 'No stocks');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('No stocks');
  });

  it('renders optional hint', () => {
    fixture.componentRef.setInput('hint', 'Add symbols later');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Add symbols later');
  });
});
