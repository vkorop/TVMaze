import { HttpService } from "@nestjs/axios";
export declare class TvshowService {
    private readonly httpService;
    constructor(httpService: HttpService);
    getShows(search: string): any;
}
