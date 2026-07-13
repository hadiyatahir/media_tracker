import { Module } from '@nestjs/common';
import { GuestMediaController } from './guest-media.controller';
import { MediaController } from './media.controller';
import { MediaService } from './media.service';

@Module({
  controllers: [MediaController, GuestMediaController],
  providers: [MediaService],
})
export class MediaModule {}
