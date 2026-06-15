import { Component, inject, signal } from '@angular/core';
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


  //Läser in service
  courseService = inject(CourseService);

  //Anropar loadCourses
  ngOnInit(){
    this.loadCourses();
  }

  //Hämtar kuser
  async loadCourses() {
    try {
      const response = await this.courseService.getCourses();
      this.courses.set(response);
      console.table(this.courses());
    } catch(error) {
      console.error(error)
      this.error.set("Kunde inte läsa in kurser - Försök igen senare.")
    }
  }
}
