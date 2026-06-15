import { Routes } from '@angular/router';
import { CourseComponent } from './pages/course/course';

export const routes: Routes = [
    {path: "", component: CourseComponent},
    {path: "**", redirectTo: "/", pathMatch: "full" }
];
