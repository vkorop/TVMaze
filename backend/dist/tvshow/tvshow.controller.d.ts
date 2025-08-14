import { TvshowService } from './tvshow.service';
export declare class TvshowController {
    private readonly tvshowService;
    constructor(tvshowService: TvshowService);
    getShows(search: string): any;
}
