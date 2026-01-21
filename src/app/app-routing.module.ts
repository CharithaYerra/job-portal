import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { JobListComponent } from './jobs/job-list/job-list.component';
import { PostJobComponent } from './recruiter/post-job/post-job.component';
import { AuthGuard } from './auth/auth.guard';
import { AppliedJobsComponent } from './jobs/applied-jobs/applied-jobs.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'jobs', component: JobListComponent },
  { path: 'post-job', component: PostJobComponent },
  { path: '**', redirectTo: '' },
  { path: 'post-job', component: PostJobComponent, canActivate: [AuthGuard] },
  { path: 'applied-jobs', component: AppliedJobsComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
