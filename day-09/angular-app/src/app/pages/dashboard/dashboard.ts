
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { FacilityService } from '../../services/facility.service';
import { InspectionService } from '../../services/inspection.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalFacilities: number = 0;
  totalInspections: number = 0;

  // Complaints API is not implemented yet
  pendingComplaints: string = '—';

  averageHygieneScore: number = 0;

  loading: boolean = true;
  errorMessage: string = '';

  constructor(
    private facilityService: FacilityService,
    private inspectionService: InspectionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {

    this.loading = true;
    this.errorMessage = '';

    // Fetch facility data
    this.facilityService.getFacilities().subscribe({

      next: (response) => {

        const facilities = response.data;

        this.totalFacilities = facilities.length;

        if (facilities.length > 0) {

          const totalScore = facilities.reduce(
            (sum: number, facility: any) =>
              sum + Number(facility.cleanliness),
            0
          );

          this.averageHygieneScore =
            Number((totalScore / facilities.length).toFixed(1));

        }

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Facility API error:', error);

        this.errorMessage = 'Unable to load facility data.';

        this.cdr.detectChanges();

      }

    });

    // Fetch inspection data
    this.inspectionService.getInspections().subscribe({

      next: (response) => {

        const inspections = response.data;

        if (Array.isArray(inspections)) {
          this.totalInspections = inspections.length;
        }

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Inspection API error:', error);

        this.errorMessage = 'Unable to load inspection data.';

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

}
