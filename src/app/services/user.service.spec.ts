import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('fetches a random user from randomuser.me', () => {
    service.getUser().subscribe();

    const req = httpMock.expectOne('https://randomuser.me/api');
    expect(req.request.method).toBe('GET');
    req.flush({ results: [] });
  });

  it('passes the API response through unchanged', () => {
    const body = { results: [{ email: 'a@example.com' }], info: { seed: 'x' } };
    let received: any;
    service.getUser().subscribe((res) => (received = res));

    httpMock.expectOne('https://randomuser.me/api').flush(body);

    expect(received).toEqual(body);
  });

  it('reports an HTTP error to the subscriber', () => {
    let status: number | undefined;
    service.getUser().subscribe({ error: (err) => (status = err.status) });

    httpMock
      .expectOne('https://randomuser.me/api')
      .flush('down', { status: 503, statusText: 'Service Unavailable' });

    expect(status).toBe(503);
  });
});
