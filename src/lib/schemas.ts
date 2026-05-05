import { z } from 'zod';

export const projectSchema = z.object({
  title: z.string().min(2, '项目名至少 2 个字'),
  aspect: z.enum(['16:9', '9:16', '1:1']),
});

export const shotSchema = z.object({
  content: z.string().min(1, '镜头内容不能为空'),
  scene: z.string().min(1),
  lens: z.string().min(1),
  move: z.string().min(1),
});

export const feedbackSchema = z.object({
  type: z.string().min(1),
  content: z.string().min(8, '请至少输入 8 个字'),
});
