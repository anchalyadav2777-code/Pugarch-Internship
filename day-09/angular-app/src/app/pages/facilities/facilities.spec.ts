
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Facility {
  id: number;
  name: string;
  location: string;
  cleanliness: number;
  status: string;
}

@Component({
  selector: 'app-facilities',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './facilities.html',
  styleUrl: './facilities.css'
})
export class Facilities {

  searchText = '';
  selectedStatus = 'All';

  facilities: Facility[] = [
    { id: 101, name: 'Main Office', location: 'Akola', cleanliness: 8.5, status: 'Good' },
    { id: 102, name: 'College Hostel', location: 'Amravati', cleanliness: 6.5, status: 'Average' },
    { id: 103, name: 'Library Building', location: 'Akola', cleanliness: 9.0, status: 'Good' },
    { id: 104, name: 'Cafeteria', location: 'Akola', cleanliness: 4.2, status: 'Poor' },
    { id: 105, name: 'Computer Lab', location: 'Amravati', cleanliness: 7.5, status: 'Good' },
    { id: 106, name: 'Sports Complex', location: 'Akola', cleanliness: 5.5, status: 'Average' }
  ];

  get filteredFacilities(): Facility[] {
    return this.facilities.filter(facility => {
      const matchesSearch =
        facility.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        facility.location.toLowerCase().includes(this.searchText.toLowerCase());

      const matchesStatus =
        this.selectedStatus === 'All' ||
        facility.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

}
