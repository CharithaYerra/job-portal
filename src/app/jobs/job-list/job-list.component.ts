import { Component, OnInit } from '@angular/core';
import { JobService } from '../job.service';
import { AuthService } from '../../auth/auth.service';
import { Job } from '../../shared/models/job.model';

@Component({
  selector: 'app-job-list',
  templateUrl: './job-list.component.html'
})
export class JobListComponent implements OnInit {

  jobs: Job[] = [];

  constructor(
    public jobService: JobService,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.jobs = this.jobService.getJobs();
  }

  apply(jobId: number) {
    this.jobService.applyJob(jobId);
    alert('Applied successfully!');
  }

  hasApplied(jobId: number): boolean {
    return this.jobService.hasApplied(jobId);
  }
}
