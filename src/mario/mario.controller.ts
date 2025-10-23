import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MarioService } from './mario.service';
import { CreateMarioDto } from './dto/create-mario.dto';
import { UpdateMarioDto } from './dto/update-mario.dto';

@Controller('mario')
export class MarioController {
  constructor(private readonly marioService: MarioService) {}

  @Post()
  create(@Body() createMarioDto: CreateMarioDto) {
    return this.marioService.create(createMarioDto);
  }

  @Get()
  findAll() {
    return this.marioService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.marioService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMarioDto: UpdateMarioDto) {
    return this.marioService.update(+id, updateMarioDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.marioService.remove(+id);
  }
}
