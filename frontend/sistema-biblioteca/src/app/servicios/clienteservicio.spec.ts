import { TestBed } from '@angular/core/testing';

import { Clienteservicio } from './clienteservicio';

describe('Clienteservicio', () => {
  let service: Clienteservicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Clienteservicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
