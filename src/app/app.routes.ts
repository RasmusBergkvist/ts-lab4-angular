import { Routes } from '@angular/router';
import { Course } from './pages/course/course';

export const routes: Routes = [
    {path: "", component: Course},
    {path: "**", redirectTo: "/", pathMatch: "full" }
];
