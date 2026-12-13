import { Body, Controller, Get, Logger, Post } from '@nestjs/common';
import { Public } from '../common/decorators/public.decorator';
import { CreateReviewDto } from './dto/create-review.dto';
import { Review } from './review';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  private readonly logger = new Logger('RequestFlow');

  constructor(private readonly reviewsService: ReviewsService) {}

  @Public()
  @Get()
  findAll(): Review[] {
    this.logger.log('[5. Controller] ReviewsController.findAll()');
    return this.reviewsService.findAll();
  }

  @Post()
  create(@Body() createReviewDto: CreateReviewDto): Review {
    this.logger.log('[5. Controller] ReviewsController.create()');
    return this.reviewsService.create(createReviewDto);
  }
}
