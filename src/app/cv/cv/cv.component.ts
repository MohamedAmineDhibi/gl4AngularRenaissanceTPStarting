import { Component, ChangeDetectionStrategy, inject, OnInit } from "@angular/core";
import { LoggerService } from "../../services/logger.service";
import { ToastrService } from "ngx-toastr";
import { CvService } from "../services/cv.service";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { EmbaucheComponent } from "../embauche/embauche.component";
import { UpperCasePipe, DatePipe } from "@angular/common";

@Component({
  selector: "app-cv",
  templateUrl: "./cv.component.html",
  styleUrls: ["./cv.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ListComponent, CvCardComponent, EmbaucheComponent, UpperCasePipe, DatePipe],
})
export class CvComponent implements OnInit {
  private logger = inject(LoggerService);
  private toastr = inject(ToastrService);
  cvService = inject(CvService);

  // signals for template
  cvs = this.cvService.cvs;
  selectedCv = this.cvService.selectedCv;
  count = this.cvService.count;
  date = new Date();

  constructor() {
    this.logger.logger("je suis le cvComponent");
    this.toastr.info("Bienvenu dans notre CvTech");
  }

  ngOnInit(): void {
    this.cvService.load();
  }

  onSelect(cv: any): void {
    this.cvService.selectCv(cv);
  }
}
