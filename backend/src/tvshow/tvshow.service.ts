import { Injectable } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { AxiosResponse } from "axios";
import { ITVShow } from "./interfaces/tvshow.interface";

@Injectable()
export class TvshowService {
    constructor(private readonly httpService: HttpService) { }

    getShows(search: string) {
        return this.httpService.get(`/search/shows`, { params: { q: search } })
            .toPromise()
            .then((res: AxiosResponse<ITVShow[]>) => res.data);
    }
}   