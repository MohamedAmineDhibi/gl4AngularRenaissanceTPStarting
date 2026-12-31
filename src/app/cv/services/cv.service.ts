import { Injectable, inject, signal, computed } from "@angular/core";
import { Cv } from "../model/cv";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";
import { API } from "../../../config/api.config";

@Injectable({ providedIn: "root" })
export class CvService {
  private http = inject(HttpClient);

  private fakeCvs: Cv[] = [
    new Cv(1, "aymen", "sellaouti", "teacher", "as.jpg", "1234", 40),
    new Cv(2, "skander", "sellaouti", "enfant", "       ", "1234", 4),
  ];

  // ---- signal state ----
  private _cvs = signal<Cv[]>([]);
  readonly cvs = this._cvs.asReadonly();

  private _selectedCv = signal<Cv | null>(null);
  readonly selectedCv = this._selectedCv.asReadonly();

  private _loaded = signal(false);
  readonly loaded = this._loaded.asReadonly();

  // ---- derived ----
  readonly count = computed(() => this._cvs().length);
  readonly isEmpty = computed(() => this._cvs().length === 0);

  // ---- load (idempotent) ----
  load(): void {
    if (this._loaded()) return;
    this.http.get<Cv[]>(API.cv).subscribe({
      next: (list) => {
        this._cvs.set(list);
        this._loaded.set(true);
      },
      error: () => {
        this._cvs.set(this.fakeCvs);
        this._loaded.set(true);
      },
    });
  }

  // ---- add ----
  addCv(cv: Cv): Observable<Cv> {
    return this.http.post<Cv>(API.cv, cv);
  }
  addToSignal(cv: Cv): void {
    this._cvs.update((list) => [...list, cv]);
  }

  // ---- delete ----
  deleteCvById(id: number): Observable<any> {
    return this.http.delete<any>(API.cv + id);
  }
  removeFromSignal(id: number): void {
    this._cvs.update((list) => list.filter((c) => c.id !== id));
  }

  // ---- reads ----
  getCvById(id: number): Observable<Cv> {
    return this.http.get<Cv>(API.cv + id);
  }
  findCvById(id: number): Cv | null {
    return this._cvs().find((cv) => cv.id == id) ?? null;
  }

  // ---- selection ----
  selectCv(cv: Cv | null): void {
    this._selectedCv.set(cv);
  }

  // ---- search ----
  selectByName(name: string) {
    const search = `{"where":{"name":{"like":"%${name}%"}}}`;
    const params = new HttpParams().set("filter", search);
    return this.http.get<any>(API.cv, { params });
  }
  selectByProperty(property: string, value: string) {
    const search = `{"where":{"${property}":"${value}"}}`;
    const params = new HttpParams().set("filter", search);
    return this.http.get<Cv[]>(API.cv, { params });
  }

  // kept for compatibility — no longer used internally
  getCvs(): Observable<Cv[]> {
    return this.http.get<Cv[]>(API.cv);
  }
  getFakeCvs(): Cv[] {
    return this.fakeCvs;
  }
}
