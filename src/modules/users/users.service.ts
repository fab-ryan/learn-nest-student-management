import { BadRequestException, HttpException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { hashPassword } from '@/utils';
import { Role } from '@/enums/role.enum';
@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto) {
    try {
      const { email } = createUserDto;
      if (await this.emailExists(email)) {
        throw new BadRequestException('User Already Exists');
      }
      const student = this.userRepository.create({
        ...createUserDto,
        password: hashPassword(createUserDto.password),
      });
      await this.userRepository.save(student);
      return student;
    } catch (error) {
      const { message } = error as Error;
      throw new HttpException(message, 500);
    }
  }

  async findAll() {
    const allStudent = await this.userRepository.findAndCount({
      where: {
        role: Role.STUDENT,
      },
    });
    return allStudent;
  }

  async findOne(id: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { id },
      select: ['lastName', 'firstName', 'id', 'email'],
    });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({
      where: { email },
    });
  }

  async emailExists(email: string): Promise<Boolean> {
    return await this.userRepository.exists({ where: { email } });
  }
}
