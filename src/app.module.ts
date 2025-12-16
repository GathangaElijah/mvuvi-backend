import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PatnersController } from './patners/patners.controller';
import { PatnersService } from './patners/patners.service';

@Module({
  imports: [],
  controllers: [AppController, PatnersController],
  providers: [AppService, PatnersService],
})
export class AppModule {}
