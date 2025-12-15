import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearLibro } from './crear-libro';

describe('CrearLibro', () => {
  let component: CrearLibro;
  let fixture: ComponentFixture<CrearLibro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CrearLibro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrearLibro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
