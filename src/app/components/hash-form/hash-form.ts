import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HashService } from '../../services/hash.service';
import { BcryptService } from '../../services/bcrypt.service';

@Component({
  selector: 'app-hash-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './hash-form.html',
  styleUrl: './hash-form.css',
})
export class HashFormComponent {
  form: FormGroup;
  hashResult = signal<string>('');
  hashType = signal<string>('SHA256');
  isLoading = signal<boolean>(false);
  copySuccess = signal<boolean>(false);
  algorithm = '';

  constructor(
    private fb: FormBuilder,
    private hashService: HashService,
    private bcryptService: BcryptService,
  ) {
    this.form = this.fb.group({
      inputText: ['', [Validators.required, Validators.minLength(1)]],
      hashAlgorithm: ['SHA256', Validators.required],
    });
  }

  async onSubmit(): Promise<void> {
    if (this.form.valid) {
      this.isLoading.set(true);
      const { inputText, hashAlgorithm } = this.form.value;
      this.algorithm = hashAlgorithm;
      let hash: string;

      try {
        switch (hashAlgorithm) {
          case 'MD5':
            hash = this.hashService.hashMD5(inputText);
            break;
          case 'SHA256':
            hash = await this.hashService.hashSHA256(inputText);
            break;
          case 'BCRYPT':
            hash = await this.bcryptService.hash(inputText);
            break;
          default:
            hash = await this.hashService.hashSHA256(inputText);
        }

        this.hashResult.set(hash);
        this.hashType.set(hashAlgorithm);
      } catch (error) {
        console.error('Error al calcular el hash:', error);
      } finally {
        this.isLoading.set(false);
      }
    }
  }

  copyToClipboard(): void {
    const hash = this.hashResult();
    if (hash) {
      navigator.clipboard.writeText(hash).then(() => {
        this.copySuccess.set(true);
        setTimeout(() => this.copySuccess.set(false), 2000);
      });
    }
  }

  resetForm(): void {
    this.form.reset({ hashAlgorithm: 'SHA256' });
    this.hashResult.set('');
    this.copySuccess.set(false);
  }
}
