
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FacilityService, Facility } from '../../services/facility.service';

@Component({
  selector: 'app-facilities',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './facilities.html',
  styleUrl: './facilities.css'
})
export class Facilities implements OnInit {

  searchText: string = '';
  selectedStatus: string = 'All';
  sortBy: string = 'name';

  facilities: Facility[] = [];
  selectedFacility: Facility | null = null;

  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private facilityService: FacilityService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFacilities();
  }

  // Load facilities from Node.js backend API
  loadFacilities(): void {
    this.loading = true;
    this.errorMessage = '';

    this.facilityService.getFacilities().subscribe({

      next: (response) => {
        console.log('API Response:', response);

        this.facilities = response.data;

        console.log('Facilities loaded:', this.facilities.length);

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error loading facilities:', error);

        this.errorMessage =
          'Unable to load facilities. Please check the backend server.';

        this.loading = false;
        this.cdr.detectChanges();
      }

    });
  }

  // Search and filter facilities
  get filteredFacilities(): Facility[] {
    return this.facilities.filter((facility) => {

      const matchesSearch =
        facility.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        facility.location.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesStatus =
        this.selectedStatus === 'All' ||
        facility.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  // Sort facilities
  get sortedFacilities(): Facility[] {
    return [...this.filteredFacilities].sort((a, b) => {

      if (this.sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }

      if (this.sortBy === 'cleanliness') {
        return b.cleanliness - a.cleanliness;
      }

      if (this.sortBy === 'cleanliness-low') {
        return a.cleanliness - b.cleanliness;
      }

      return 0;
    });
  }

  // View facility details using backend API
  viewDetails(facility: Facility): void {

    this.facilityService.getFacilityById(facility.id).subscribe({

      next: (response) => {
        this.selectedFacility = response.data;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error loading facility details:', error);

        this.errorMessage = 'Unable to load facility details.';
        this.cdr.detectChanges();
      }

    });
  }

  // Close facility details
  closeDetails(): void {
    this.selectedFacility = null;
  }

}
