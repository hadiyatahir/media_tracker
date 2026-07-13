import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { GuestAuthGuard } from '../auth/guards/guest-auth.guard';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { CreateMediaDto } from './dto/create-media.dto';
import { UpdateMediaDto } from './dto/update-media.dto';
import { MediaService } from './media.service';

@ApiTags('Guest Media')
@ApiBearerAuth()
@UseGuards(GuestAuthGuard)
@Controller('guest/media')
export class GuestMediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post()
  @ApiOperation({ summary: 'Create a media item for a guest session' })
  @ApiResponse({ status: 201, description: 'Guest media item created' })
  create(
    @CurrentUser() guest: JwtPayload,
    @Body() createMediaDto: CreateMediaDto,
  ) {
    return this.mediaService.createForGuest(guest.sub, createMediaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all media items for the guest session' })
  findAll(@CurrentUser() guest: JwtPayload) {
    return this.mediaService.findAllForGuest(guest.sub);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single guest media item by ID' })
  findOne(@CurrentUser() guest: JwtPayload, @Param('id') id: string) {
    return this.mediaService.findOneForGuest(guest.sub, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a guest media item' })
  update(
    @CurrentUser() guest: JwtPayload,
    @Param('id') id: string,
    @Body() updateMediaDto: UpdateMediaDto,
  ) {
    return this.mediaService.updateForGuest(guest.sub, id, updateMediaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a guest media item' })
  remove(@CurrentUser() guest: JwtPayload, @Param('id') id: string) {
    return this.mediaService.removeForGuest(guest.sub, id);
  }
}
