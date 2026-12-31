import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { CvService } from "../services/cv.service";
import { Cv } from "../model/cv";
import { ToastrService } from "ngx-toastr";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { AuthService } from "../../auth/services/auth.service";
import { DefaultImagePipe } from "../pipes/default-image.pipe";

@Component({
  selector: "app-details-cv",
  templateUrl: "./details-cv.component.html",
  styleUrls: ["./details-cv.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CvCardComponent, DefaultImagePipe],
})
export class DetailsCvComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cvService = inject(CvService);
  private toastr = inject(ToastrService);
  authService = inject(AuthService);

  cv = signal<Cv | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.cvService.getCvById(id).subscribe({
      next: (cv) => this.cv.set(cv),
      error: () => this.cv.set(this.cvService.findCvById(id)),
    });
  }

  deleteCv(cv: Cv): void {
    this.cvService.deleteCvById(cv.id).subscribe({
      next: () => {
        this.cvService.removeFromSignal(cv.id);
        this.toastr.success("CV supprimé");
        this.router.navigate(["/cv"]);
      },
      error: () => this.toastr.error("Erreur suppression"),
    });
  }
}
