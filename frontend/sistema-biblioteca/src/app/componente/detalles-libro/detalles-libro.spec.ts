import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetallesLibro } from './detalles-libro';

describe('DetallesLibro', () => {
  let component: DetallesLibro;
  let fixture: ComponentFixture<DetallesLibro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetallesLibro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetallesLibro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
