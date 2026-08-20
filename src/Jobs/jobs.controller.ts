import { Body, Controller, ParseArrayPipe, Post, UsePipes, ValidationPipe } from "@nestjs/common";
import { JobsService } from "./jobs.service";
import { CreateJobDTO } from "./DTOs/createJob.DTO";
import { JoiValidationPipe } from "./joiValidation.pipe";
import { createJobSchema } from "./createJobsSchema";

@Controller("jobs")
export class JobsController {
    constructor(private readonly jobsService: JobsService) {}

    @Post()
    // @UsePipes(new JoiValidationPipe(createJobSchema))
    async createJob(@Body( new ParseArrayPipe({items : CreateJobDTO}) ,ValidationPipe) createJobDTO : CreateJobDTO[]){
        return this.jobsService.createJob(createJobDTO);
    }
}