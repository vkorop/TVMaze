import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TvshowService } from './tvshow.service';
import { TvshowController } from './tvshow.controller';
import { ConfigService } from '@nestjs/config';

@Module({
    imports: [
        HttpModule.registerAsync({
            useFactory: (configService: ConfigService) => ({
                timeout: 5000,
                maxRedirects: 5,
                baseURL: configService.get<string>('TVSHOWS_BASE_URL'),
            }),
            inject: [ConfigService],
        }),
    ],
    controllers: [TvshowController],
    providers: [TvshowService],
})
export class TvshowModule { }