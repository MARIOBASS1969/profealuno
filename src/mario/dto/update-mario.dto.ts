import { PartialType } from '@nestjs/mapped-types';
import { CreateMarioDto } from './create-mario.dto';

export class UpdateMarioDto extends PartialType(CreateMarioDto) {}
