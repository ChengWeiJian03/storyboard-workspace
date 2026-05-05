import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projects: ProjectsService) {}

  @Get()
  findAll() {
    return this.projects.findAll();
  }

  @Get(':id/shots')
  findShots(@Param('id') id: string) {
    return this.projects.findShots(id);
  }

  @Post()
  create(@Body() body: { title: string; aspect: string }) {
    return this.projects.create(body);
  }

  @Patch('shots/:id')
  updateShot(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.projects.updateShot(id, body);
  }
}
