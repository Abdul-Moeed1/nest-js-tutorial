import { Injectable } from "@nestjs/common";

@Injectable()
export class JobsService {
    createJob(createJobDTO : any){
        return createJobDTO;
    }
}