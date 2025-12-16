import { Controller, Post } from '@nestjs/common';

@Controller('patners')
export class PatnersController {
  @Post('register')
  async create(@Body() createPatnersDto: CreatePartnersDto) {
    return 'This action adds a new patners';
  }
}
