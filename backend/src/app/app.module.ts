import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TvshowModule } from 'src/tvshow/tvshow.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TvshowModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
