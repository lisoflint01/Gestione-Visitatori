import { TestBed } from '@angular/core/testing';

import { Prova } from './prova';

describe('Prova', () => {
  let service: Prova;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Prova);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
