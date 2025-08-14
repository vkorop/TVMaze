import { Controller, Get, Query } from '@nestjs/common';
import { TvshowService } from './tvshow.service';

@Controller('tvshows')
export class TvshowController {
    constructor(private readonly tvshowService: TvshowService) { }

    @Get('search')
    getShows(@Query('search') search: string) {
        return this.tvshowService.getShows(search);
    }
}
