import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
  private projects = [
    { id: 'p1', title: '城市短片预演', aspect: '16:9', status: '可编辑' },
    { id: 'p2', title: '品牌广告分镜', aspect: '16:9', status: '可查看' },
  ];

  private shots = [
    { id: 's1', projectId: 'p1', no: '1', scene: '01', content: '清晨街道，主角从画面左侧进入。', lens: '远景', move: '横摇' },
    { id: 's2', projectId: 'p1', no: '2', scene: '01', content: '主角停下，看向橱窗倒影。', lens: '中景', move: '视平' },
  ];

  findAll() {
    return this.projects;
  }

  findShots(projectId: string) {
    return this.shots.filter(shot => shot.projectId === projectId);
  }

  create(body: { title: string; aspect: string }) {
    const project = { id: `p${Date.now()}`, title: body.title, aspect: body.aspect, status: '可编辑' };
    this.projects.unshift(project);
    return project;
  }

  updateShot(id: string, body: Record<string, unknown>) {
    const target = this.shots.find(shot => shot.id === id);
    if (target) Object.assign(target, body);
    return target;
  }
}
