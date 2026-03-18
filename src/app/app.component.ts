import { Component, inject } from '@angular/core'
import { SupabaseService } from './supabase.service'

import { AuthComponent } from './auth/auth.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AuthComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  private supabaseService = inject(SupabaseService)

  // Exponemos el Signal al HTML
  user = this.supabaseService.currentUser

  async logout() {
    await this.supabaseService.signOut()
  }
}