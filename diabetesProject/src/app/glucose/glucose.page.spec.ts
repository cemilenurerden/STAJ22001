import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlucosePage } from './glucose.page';

describe('GlucosePage', () => {
  let component: GlucosePage;
  let fixture: ComponentFixture<GlucosePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GlucosePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
