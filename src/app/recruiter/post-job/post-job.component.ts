import { Component } from '@angular/core';
import { JobService } from '../../jobs/job.service';
import { Job } from '../../shared/models/job.model';


@Component({
  selector: 'app-post-job',
  templateUrl: './post-job.component.html'
})
export class PostJobComponent {

  job: Job = {
  id: 0,
  title: '',
  company: '',
  location: '',
  description: ''
};


  constructor(public jobService: JobService) {}

  postJob() {
    this.jobService.addJob(this.job);
    alert('Job Posted Successfully!');
    this.job = {
      id: 0,
      title: '',
      company: '',
      location: '',
      description: '' };
  }
}
