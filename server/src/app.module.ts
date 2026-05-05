import { Module } from '@nestjs/common';
import { ProjectsModule } from './projects/projects.module';
import { PrismaService } from './prisma.service';
import { RedisService } from './redis.service';
import { CollabGateway } from './collab.gateway';

@Module({
  imports: [ProjectsModule],
  providers: [PrismaService, RedisService, CollabGateway],
})
export class AppModule {}
