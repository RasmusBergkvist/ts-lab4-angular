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

  //Sortering efter kollumn
  sortBy = signal<"code" | "coursename" | "progression">("code");

  //Sortering efter stigande eller fallande ordning
  sortDirection = signal<"asc" | "desc">("asc");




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
    const sortDirection = this.sortDirection()

    //Skapar kopia av kurserna till sorteringen
    const sortedCourses = [...courses];

    //Sorterar efter kolumn och ordning
    sortedCourses.sort((a, b) => {
      //Hämtar värdet från kolumnen
    const sortA = a[sortBy];
    const sortB = b[sortBy];
    
    //Jämför kurserna ochsorterar i fallande eller stigande ordning.
    return sortDirection === "asc" 
    ? sortA.localeCompare(sortB) : sortB.localeCompare(sortA);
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

  //Metod för att ändra sorteringsordningen
  changeSort(sortColumn: "code" | "coursename" | "progression") {
    if (this.sortBy() === sortColumn) {
      //Uppdaterar sorteringen och växlar mellan fallande och stigande ordning
      this.sortDirection.update(currentSort => currentSort === "asc" ? "desc" : "asc");
    } else {
      //Kolumnen som ska sorteras
      this.sortBy.set(sortColumn);
      //Återställer till ordningen till stigande
      this.sortDirection.set("asc");
    }
  }
}


