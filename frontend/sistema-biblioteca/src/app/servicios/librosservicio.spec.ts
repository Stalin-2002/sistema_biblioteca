import { TestBed } from '@angular/core/testing';

import { Librosservicio } from './librosservicio';

describe('Librosservicio', () => {
  let service: Librosservicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Librosservicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
