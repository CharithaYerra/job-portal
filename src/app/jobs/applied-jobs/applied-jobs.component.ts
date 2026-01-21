import { Component, OnInit } from '@angular/core';
import { JobService } from '../job.service';
import { AuthService } from '../../auth/auth.service';
import { Job } from '../../shared/models/job.model';

@Component({
  selector: 'app-applied-jobs',
  templateUrl: './applied-jobs.component.html'
})
export class AppliedJobsComponent implements OnInit {

  appliedJobs: Job[] = [];

  constructor(
    private jobService: JobService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    const user = this.auth.getUser();
    if (user) {
      this.appliedJobs = this.jobService.getAppliedJobs(user.email);
    }
  }
}
