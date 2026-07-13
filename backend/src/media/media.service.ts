import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMediaDto } from './dto/create-media.dto';
import { UpdateMediaDto } from './dto/update-media.dto';

@Injectable()
export class MediaService {
  constructor(private readonly prisma: PrismaService) {}

  createForUser(userId: string, createMediaDto: CreateMediaDto) {
    return this.prisma.media.create({
      data: {
        ...createMediaDto,
        userId,
      },
    });
  }

  createForGuest(guestId: string, createMediaDto: CreateMediaDto) {
    return this.prisma.media.create({
      data: {
        ...createMediaDto,
        guestId,
      },
    });
  }

  findAllForUser(userId: string) {
    return this.prisma.media.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findAllForGuest(guestId: string) {
    return this.prisma.media.findMany({
      where: { guestId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOneForUser(userId: string, id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });

    if (!media || media.userId !== userId) {
      throw new NotFoundException('Media item not found');
    }

    return media;
  }

  async findOneForGuest(guestId: string, id: string) {
    const media = await this.prisma.media.findUnique({ where: { id } });

    if (!media || media.guestId !== guestId) {
      throw new NotFoundException('Media item not found');
    }

    return media;
  }

  async updateForUser(
    userId: string,
    id: string,
    updateMediaDto: UpdateMediaDto,
  ) {
    await this.findOneForUser(userId, id);

    return this.prisma.media.update({
      where: { id },
      data: updateMediaDto,
    });
  }

  async updateForGuest(
    guestId: string,
    id: string,
    updateMediaDto: UpdateMediaDto,
  ) {
    await this.findOneForGuest(guestId, id);

    return this.prisma.media.update({
      where: { id },
      data: updateMediaDto,
    });
  }

  async removeForUser(userId: string, id: string) {
    await this.findOneForUser(userId, id);

    return this.prisma.media.delete({
      where: { id },
    });
  }

  async removeForGuest(guestId: string, id: string) {
    await this.findOneForGuest(guestId, id);

    return this.prisma.media.delete({
      where: { id },
    });
  }
}
