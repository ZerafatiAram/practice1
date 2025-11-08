import { Routes } from '@angular/router';
import { Mainpage } from './+pages/main-page/mainpage';
import { Skillspage } from './+pages/skills-page/skillspage';
import { Workhistorypage } from './+pages/work-history-page/workhistorypage';
import { Educationpage } from './+pages/education-page/educationpage';
import { Contactpage } from './+pages/contact-page/contactpage';
import { NotFoundPage } from './+pages/not-found-page/not-found-page';

export const routes: Routes = [
    { path: 'main', component: Mainpage },
    { path: 'skills', component: Skillspage },
    { path: 'workhistory', component: Workhistorypage },
    { path: 'education', component: Educationpage },
    { path: 'contact', component: Contactpage },
    { path: '', redirectTo: '/main', pathMatch: 'full' },
    { path: '**', component: NotFoundPage }
];
