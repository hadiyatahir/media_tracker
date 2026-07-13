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
import { UserAuthGuard } from '../auth/guards/user-auth.guard';
import { JwtPayload } from '../auth/interfaces/jwt-payload.interface';
import { CreateMediaDto } from './dto/create-media.dto';
import { UpdateMediaDto } from './dto/update-media.dto';
import { MediaService } from './media.service';

@ApiTags('Media')
@ApiBearerAuth()
@UseGuards(UserAuthGuard)
@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post()
  @ApiOperation({ summary: 'Create a media item for the authenticated user' })
  @ApiResponse({ status: 201, description: 'Media item created' })
  create(
    @CurrentUser() user: JwtPayload,
    @Body() createMediaDto: CreateMediaDto,
  ) {
    return this.mediaService.createForUser(user.sub, createMediaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all media items for the authenticated user' })
  findAll(@CurrentUser() user: JwtPayload) {
    return this.mediaService.findAllForUser(user.sub);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single media item by ID' })
  findOne(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.mediaService.findOneForUser(user.sub, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a media item' })
  update(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() updateMediaDto: UpdateMediaDto,
  ) {
    return this.mediaService.updateForUser(user.sub, id, updateMediaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a media item' })
  remove(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.mediaService.removeForUser(user.sub, id);
  }
}
