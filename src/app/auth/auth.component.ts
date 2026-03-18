import { Component, inject, signal, OnInit } from '@angular/core'
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { SupabaseService } from '../supabase.service'

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent implements OnInit {
  private supabase = inject(SupabaseService)
  private fb = inject(FormBuilder)

  authForm!: FormGroup
  loading = signal(false)
  isSignUp = signal(true) // Controla qué formulario se ve

  ngOnInit() {
    this.authForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]] // Solo obligatorio en SignUp
    })
  }

  // FLUJO 1: Registro con Email y Password
  async handleSignUp() {
    try {
      this.loading.set(true)
      const { email, password } = this.authForm.value
      const { error } = await this.supabase.signUp(email, password)

      if (error) throw error
      alert('¡Cuenta creada! Revisa tu email para confirmar.')
    } catch (error: any) {
      alert(error.message)
    } finally {
      this.loading.set(false)
    }
  }

  // FLUJO 2: Login con Magic Link (Sin Password)
  async handleMagicLink() {
    try {
      this.loading.set(true)
      const email = this.authForm.value.email
      const { error } = await this.supabase.signInWithOtp(email)

      if (error) throw error
      alert('Enlace mágico enviado. ¡Revisa tu bandeja de entrada!')
    } catch (error: any) {
      alert(error.message)
    } finally {
      this.loading.set(false)
    }
  }

  toggleMode() {
    this.isSignUp.update(val => !val)
    this.authForm.reset() // Limpiamos para evitar basura entre modos
  }
}