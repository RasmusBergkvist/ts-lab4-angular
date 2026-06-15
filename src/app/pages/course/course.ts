import { Component, computed, inject, signal } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.interface';

@Component({
  selector: 'app-course',
  imports: [],
  templateUrl: './course.html',
  styleUrl: './course.scss',
})
export class CourseComponent {
  courses = signal<Course[]>([]);
  error = signal<string | null>(null);

  //Sortering eger kollumn
  sortBy = signal<"code" | "coursename" | "progression">("code");


  //Filtrera och sortera kurser
  filterText = signal<string>("");
  filteredAndSortedCourses = computed(() => {
    const filter = this.filterText().trim().toLocaleLowerCase();
    let courses = this.courses();

    //Filtrering
    if (filter) {
      courses = courses.filter(c =>
        c.code.toLocaleLowerCase().includes(filter) ||
        c.coursename.toLocaleLowerCase().includes(filter)
      );
    }
    
    const sortBy = this.sortBy();

    //Skapar kopia av kurserna till sorteringen
    const sortedCourses = [...courses];

    //Sorterar efter kolumn
    sortedCourses.sort((a, b) => {
    if(sortBy === "code") {
      return a.code.localeCompare(b.code);
    } else if(sortBy ==="coursename") {
      return a.coursename.localeCompare(b.coursename);
    } else {
      return a.progression.localeCompare(b.progression);
    }
    });

    return sortedCourses;

  });


  //Läser in service
  courseService = inject(CourseService);

  //Anropar loadCourses
  ngOnInit() {
    this.loadCourses();
  }

  //Hämtar kuser
  async loadCourses() {
    try {
      const response = await this.courseService.getCourses();
      this.courses.set(response);
      console.table(this.courses());
    } catch (error) {
      console.error(error)
      this.error.set("Kunde inte läsa in kurser - Försök igen senare.")
    }
  }
}
