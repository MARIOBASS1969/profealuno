import { Injectable } from '@nestjs/common';
import { CreateMarioDto } from './dto/create-mario.dto';
import { UpdateMarioDto } from './dto/update-mario.dto';

@Injectable()
export class MarioService {
  create(createMarioDto: CreateMarioDto) {
    return 'This action adds a new mario';
  }

  findAll() {
    return `This action returns all mario`;
  }

  findOne(id: number) {
    return `This action returns a #${id} mario`;
  }

  update(id: number, updateMarioDto: UpdateMarioDto) {
    return `This action updates a #${id} mario`;
  }

  remove(id: number) {
    return `This action removes a #${id} mario`;
  }
}
