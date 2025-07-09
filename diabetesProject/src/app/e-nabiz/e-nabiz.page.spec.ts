import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ENabizPage } from './e-nabiz.page';

describe('ENabizPage', () => {
  let component: ENabizPage;
  let fixture: ComponentFixture<ENabizPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ENabizPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
