import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoLibro } from './listado-libro';

describe('ListadoLibro', () => {
  let component: ListadoLibro;
  let fixture: ComponentFixture<ListadoLibro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListadoLibro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListadoLibro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
