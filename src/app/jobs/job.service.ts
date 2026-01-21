import { Injectable } from '@angular/core';
import { Job } from '../shared/models/job.model';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class JobService {

  private jobs: Job[] = JSON.parse(localStorage.getItem('jobs') || '[]');

  constructor(private auth: AuthService) {}

  private save() {
    localStorage.setItem('jobs', JSON.stringify(this.jobs));
  }

  getJobs(): Job[] {
    return this.jobs;
  }

  addJob(job: Job) {
    job.id = Date.now();
    job.applicants = [];
    this.jobs.push(job);
    this.save();
  }

  applyJob(jobId: number) {
    const user = this.auth.getUser();
    if (!user) return;

    const job = this.jobs.find(j => j.id === jobId);
    if (job && !job.applicants?.includes(user.email)) {
      job.applicants?.push(user.email);
      this.save();
    }
  }

  hasApplied(jobId: number): boolean {
    const user = this.auth.getUser();
    const job = this.jobs.find(j => j.id === jobId);
    return job?.applicants?.includes(user?.email) ?? false;
  }

  getAppliedJobs(email: string): Job[] {
    return this.jobs.filter(job =>
      job.applicants?.includes(email)
    );
  }
}
