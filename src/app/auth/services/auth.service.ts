import { Injectable, inject, signal, computed } from "@angular/core";
import { CredentialsDto } from "../dto/credentials.dto";
import { LoginResponseDto } from "../dto/login-response.dto";
import { HttpClient } from "@angular/common/http";
import { API } from "../../../config/api.config";
import { Observable, tap } from "rxjs";

export interface AuthUser {
  id: string;
  email: string;
}

@Injectable({ providedIn: "root" })
export class AuthService {
  private http = inject(HttpClient);

  private _user = signal<AuthUser | null>(null);
  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);

  constructor() {
    this.restore();
  }

  private restore(): void {
    const id = localStorage.getItem("userId");
    const email = localStorage.getItem("userEmail");
    if (id && email) {
      this._user.set({ id, email });
    }
  }

  login(credentials: CredentialsDto): Observable<LoginResponseDto> {
    return this.http.post<LoginResponseDto>(API.login, credentials).pipe(
      tap((response) => {
        const user: AuthUser = {
          id: String(response.id),
          email: credentials.email,
        };
        this._user.set(user);
        localStorage.setItem("userId", user.id);
        localStorage.setItem("userEmail", user.email);
      })
    );
  }

  logout(): void {
    this._user.set(null);
    localStorage.removeItem("userId");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("token"); // legacy cleanup
  }
}
