export type ShotStatus = '草稿' | '待确认' | '已锁定';

export type Shot = {
  id: string;
  projectId: string;
  no: string;
  scene: string;
  image: string;
  imageUrl?: string;
  content: string;
  lens: string;
  move: string;
  actor: string;
  sound: string;
  note: string;
  duration: number;
  status: ShotStatus;
};

export type Project = {
  id: string;
  icon: string;
  title: string;
  owner: string;
  shots: number;
  members: number;
  updated: string;
  status: string;
  progress: number;
};

export type Schedule = {
  id: string;
  projectId: string;
  title: string;
  time: string;
  location: string;
  shotIds: string[];
  weather: string;
};

export type ContactGroup = {
  id: string;
  name: string;
  role: string;
  count: number;
};
