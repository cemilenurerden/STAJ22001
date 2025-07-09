import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InsulinPage } from './insulin.page';

describe('InsulinPage', () => {
  let component: InsulinPage;
  let fixture: ComponentFixture<InsulinPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InsulinPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
