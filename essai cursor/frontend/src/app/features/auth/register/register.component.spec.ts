import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { RegisterComponent } from './register.component';

class AuthServiceStub {
  register(data: any) {
    return of({ id: '3', ...data });
  }
}

class RouterStub {
  navigate(commands: any[]) {
    return Promise.resolve(true);
  }
}

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authService: AuthService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideHttpClient(),
        { provide: AuthService, useClass: AuthServiceStub },
        { provide: Router, useClass: RouterStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should invalidate when form is empty', () => {
    component.registerForm.reset();
    expect(component.registerForm.valid).toBeFalse();
  });

  it('should show error notification when invalid submit', () => {
    spyOn(component, 'showNotification');
    component.submit();
    expect(component.showNotification).toHaveBeenCalledWith(
      'error',
      'Veuillez corriger les erreurs du formulaire'
    );
  });

  it('should call AuthService.register on valid submit', () => {
    const spy = spyOn(authService, 'register').and.callThrough();
    component.registerForm.setValue({
      name: 'John',
      email: 'john@example.com',
      password: 'Abcdef1',
      confirmPassword: 'Abcdef1',
    });
    component.submit();
    expect(spy).toHaveBeenCalled();
  });

  it('should handle register error', () => {
    spyOn(authService, 'register').and.returnValue(
      throwError(() => new Error('fail'))
    );
    spyOn(component as any, 'showNotification');
    component.registerForm.setValue({
      name: 'John',
      email: 'john@example.com',
      password: 'Abcdef1',
      confirmPassword: 'Abcdef1',
    });
    component.submit();
    expect((component as any).showNotification).toHaveBeenCalled();
  });
});
