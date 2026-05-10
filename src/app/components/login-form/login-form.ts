import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, Subject, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
  ],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm implements OnInit, OnDestroy {
  formUser!: FormGroup;
  loading = false;
  errorMessage = '';
  isRegisterMode = false;
  private destroyed$ = new Subject<void>();
  private siteKey = '6LfPfOIsAAAAAFVg9gcFMZbfHmkRWwMpp_JrkCoA';
  private action = 'login';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.formUser = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(128)]],
    });
  }

  get f() {
    return this.formUser.controls;
  }

  onSubmit(): void {
    this.errorMessage = '';
    if (this.formUser.invalid) {
      this.formUser.markAllAsTouched();
      return;
    }

    const grecaptcha = (window as any).grecaptcha;
    if (!grecaptcha || !grecaptcha.ready) {
      this.errorMessage = 'reCAPTCHA no disponible';
      return;
    }

    this.loading = true;
    this.action = this.isRegisterMode ? 'register' : 'login';
    grecaptcha.ready(() => {
      grecaptcha
        .execute(this.siteKey, { action: this.action })
        .then((token: string) => this.callAuthApi(token))
        .catch((err: any) => {
          this.loading = false;
          this.errorMessage = 'Error al ejecutar reCAPTCHA';
        });
    });
  }

  private callAuthApi(recaptchaToken: string) {
    const { email, password } = this.formUser.value;
    const authMethod = this.isRegisterMode
      ? this.auth.register(email, password, recaptchaToken)
      : this.auth.login(email, password, recaptchaToken);

    authMethod
      .pipe(
        takeUntil(this.destroyed$),
        finalize(() => (this.loading = false)),
      )
      .subscribe({
        next: (res) => {
          if (res?.token) {
            this.auth.saveToken(res.token);
            this.router.navigate(['/']);
          } else {
            this.errorMessage = 'Respuesta inválida del servidor';
          }
        },
        error: (err) => {
          console.log('Error en autenticación:', err);
          this.errorMessage = err?.error;
        },
      });
  }

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
    this.formUser.reset();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }
}
