import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ToastrService } from 'ngx-toastr';
import { of, throwError } from 'rxjs';

import { AppComponent } from './app.component';
import { UserService } from './services/user.service';

describe('AppComponent', () => {
  let userService: jasmine.SpyObj<UserService>;
  let toastr: jasmine.SpyObj<ToastrService>;

  beforeEach(async () => {
    userService = jasmine.createSpyObj<UserService>('UserService', ['getUser']);
    toastr = jasmine.createSpyObj<ToastrService>('ToastrService', ['error']);

    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      providers: [
        { provide: UserService, useValue: userService },
        { provide: ToastrService, useValue: toastr },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it('shows the first user from the API in the card', () => {
    const first = { email: 'first@example.com' };
    userService.getUser.and.returnValue(of({ results: [first, { email: 'x' }] }));

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.user).toBe(first);
    expect((fixture.nativeElement as HTMLElement).querySelector('app-card')).not.toBeNull();
  });

  it('shows "Loading..." until a user arrives', () => {
    userService.getUser.and.returnValue(of({ results: [] }));

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-card')).toBeNull();
    expect(el.textContent).toContain('Loading...');
  });

  it('shows an error toast when the API call fails', () => {
    userService.getUser.and.returnValue(throwError({ status: 500 }));

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    expect(toastr.error).toHaveBeenCalledWith(500 as any, 'Something went wrong.....');
  });
});
