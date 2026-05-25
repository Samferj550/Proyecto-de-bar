import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalisisCliente } from './analisis-cliente';

describe('AnalisisCliente', () => {
  let component: AnalisisCliente;
  let fixture: ComponentFixture<AnalisisCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalisisCliente],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalisisCliente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
