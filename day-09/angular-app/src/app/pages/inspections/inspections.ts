
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Inspection,
  InspectionService
} from '../../services/inspection.service';

@Component({
  selector: 'app-inspections',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inspections.html',
  styleUrl: './inspections.css'
})
export class Inspections implements OnInit {

  inspectionForm: FormGroup;

  inspections: Inspection[] = [];

  loading: boolean = false;
  saving: boolean = false;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private inspectionService: InspectionService,
    private cdr: ChangeDetectorRef
  ) {

    this.inspectionForm = this.fb.group({
      facility: ['', Validators.required],
      inspector: ['', Validators.required],
      date: ['', Validators.required],
      cleanliness: [
        5,
        [Validators.required, Validators.min(1), Validators.max(10)]
      ],
      odor: [
        5,
        [Validators.required, Validators.min(1), Validators.max(10)]
      ],
      remarks: ['', Validators.required]
    });

  }

  ngOnInit(): void {
    this.loadInspections();
  }

  // Fetch inspection history from backend
  loadInspections(): void {

    this.loading = true;
    this.errorMessage = '';

    this.inspectionService.getInspections().subscribe({

      next: (response) => {

        this.inspections = response.data as Inspection[];

        this.loading = false;

        console.log('Inspections loaded:', this.inspections);

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error loading inspections:', error);

        this.errorMessage =
          'Unable to load inspections. Please check the backend server.';

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

  // Save a new inspection through POST API
  onSubmit(): void {

    if (this.inspectionForm.invalid) {

      this.inspectionForm.markAllAsTouched();

      return;

    }

    this.saving = true;
    this.errorMessage = '';

    const formValue = this.inspectionForm.value;

    const newInspection = {
      facility: formValue.facility,
      inspector: formValue.inspector,
      date: formValue.date,
      cleanliness: Number(formValue.cleanliness),
      odor: Number(formValue.odor),
      remarks: formValue.remarks
    };

    this.inspectionService.createInspection(newInspection).subscribe({

      next: (response) => {

        const savedInspection = response.data as Inspection;

        this.inspections.unshift(savedInspection);

        alert('Inspection saved successfully!');

        this.inspectionForm.reset({
          facility: '',
          inspector: '',
          date: '',
          cleanliness: 5,
          odor: 5,
          remarks: ''
        });

        this.saving = false;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error saving inspection:', error);

        this.errorMessage =
          error.error?.message || 'Unable to save inspection.';

        this.saving = false;

        this.cdr.detectChanges();

      }

    });

  }

}
