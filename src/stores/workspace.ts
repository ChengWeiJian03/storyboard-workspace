import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { ContactGroup, Project, Schedule, Shot } from '@/types';

const lensOptions = ['远景', '全景', '中景', '近景', '特写'];
const moveOptions = ['固定', '视平', '横摇', '推轨', '拉远', '跟拍', '手持'];
const nonDeletableColumnKeys = ['drag', 'actions'];

const initialShots: Shot[] = [
  { id: 's1', projectId: 'p1', no: '1', scene: '01', image: '清晨街道', content: '清晨街道，主角从画面左侧进入，停在橱窗倒影前。', lens: '远景', move: '横摇', actor: '演员A', sound: '城市环境声', note: '注意逆光和玻璃反射', duration: 42, status: '待确认' },
  { id: 's2', projectId: 'p1', no: '2', scene: '01', image: '窗边倒影', content: '主角停下，看向橱窗倒影，背景人流虚化。', lens: '中景', move: '视平', actor: '演员A', sound: '脚步声', note: '焦点拉回人物', duration: 28, status: '草稿' },
  { id: 's3', projectId: 'p1', no: '3', scene: '02', image: '手机特写', content: '电话震动，屏幕出现陌生号码，手指犹豫。', lens: '特写', move: '固定', actor: '道具', sound: '震动声', note: '手机屏可后期合成', duration: 18, status: '已锁定' },
  { id: 's4', projectId: 'p1', no: '4', scene: '02', image: '天桥回望', content: '主角回头，远处车流和霓虹形成压迫感。', lens: '近景', move: '推轨', actor: '演员A/群演', sound: '街道声渐弱', note: '轨道从侧后方推进', duration: 36, status: '待确认' },
  { id: 's5', projectId: 'p2', no: '1', scene: 'A01', image: '产品亮相', content: '产品在柔光中旋转，品牌标识从反光里出现。', lens: '特写', move: '固定', actor: '产品', sound: '轻音乐', note: '突出材质和高光', duration: 20, status: '草稿' },
  { id: 's6', projectId: 'p2', no: '2', scene: 'A01', image: '城市屏幕', content: '户外大屏切入广告主视觉，路人短暂停留观看。', lens: '全景', move: '推轨', actor: '群演', sound: '城市环境声', note: '屏幕内容后期合成', duration: 32, status: '待确认' },
  { id: 's7', projectId: 'p3', no: '1', scene: 'R01', image: '雨夜巷口', content: '雨水打在霓虹招牌上，人物从巷口快速穿过。', lens: '远景', move: '跟拍', actor: '演员A', sound: '雨声', note: '地面需提前洒水补反光', duration: 38, status: '草稿' },
  { id: 's8', projectId: 'p3', no: '2', scene: 'R02', image: '车灯压近', content: '车灯从画面深处逼近，人物贴墙躲避。', lens: '近景', move: '手持', actor: '演员A/车辆', sound: '刹车声', note: '注意安全距离', duration: 26, status: '待确认' },
];

const initialProjects: Project[] = [
  { id: 'p1', icon: 'film', title: '城市短片预演', owner: '我', shots: 36, members: 4, updated: '今天 14:20', status: '可编辑', progress: 68 },
  { id: 'p2', icon: 'briefcase', title: '品牌广告分镜', owner: '我', shots: 18, members: 2, updated: '昨天 21:10', status: '可查看', progress: 42 },
  { id: 'p3', icon: 'cloud-rain', title: '雨夜追逐场', owner: '合作组', shots: 52, members: 7, updated: '4月28日', status: '可编辑', progress: 81 },
];

function renumberShots(shots: Shot[]) {
  shots.forEach((shot, index) => {
    shot.no = String(index + 1);
  });
}

export const useWorkspaceStore = defineStore('workspace', () => {
  const query = ref('');
  const projects = ref<Project[]>(initialProjects);
  const activeProjectId = ref(initialProjects[0]?.id || '');
  const allShots = ref<Shot[]>(initialShots);
  const hiddenColumns = ref<string[]>([]);
  const deletedColumns = ref<string[]>([]);
  const columnLabels = ref<Record<string, string>>({});
  const allSchedules = ref<Schedule[]>([
    { id: 'd1', projectId: 'p1', title: '第一拍摄日', time: '2026-05-06 08:30', location: '旧商业街', shotIds: ['s1', 's2', 's4'], weather: '多云' },
    { id: 'd2', projectId: 'p1', title: '夜景补拍', time: '2026-05-07 19:00', location: '天桥', shotIds: ['s3'], weather: '小雨' },
    { id: 'd3', projectId: 'p2', title: '棚内产品日', time: '2026-05-08 10:00', location: '品牌摄影棚', shotIds: ['s5'], weather: '室内' },
    { id: 'd4', projectId: 'p3', title: '雨夜外景', time: '2026-05-09 20:00', location: '老巷口', shotIds: ['s7', 's8'], weather: '小雨' },
  ]);
  const contacts = ref<ContactGroup[]>([
    { id: 'c1', name: '导演组', role: '可编辑', count: 3 },
    { id: 'c2', name: '制片组', role: '可查看', count: 5 },
    { id: 'c3', name: '摄影组', role: '可编辑', count: 4 },
  ]);

  const projectsWithShotCounts = computed(() => projects.value.map(project => ({
    ...project,
    shots: allShots.value.filter(shot => shot.projectId === project.id).length,
  })));
  const filteredProjects = computed(() => projectsWithShotCounts.value.filter(project => project.title.includes(query.value)));
  const shots = computed(() => allShots.value.filter(shot => shot.projectId === activeProjectId.value));
  const schedules = computed(() => allSchedules.value.filter(schedule => schedule.projectId === activeProjectId.value));
  const totalDuration = computed(() => shots.value.reduce((sum, shot) => sum + shot.duration, 0));

  function setActiveProject(id: string) {
    activeProjectId.value = projects.value.some(project => project.id === id) ? id : projects.value[0]?.id || '';
  }

  function createProject(title: string, aspect: '16:9' | '9:16' | '1:1') {
    const id = `p${Date.now()}`;
    projects.value.unshift({
      id,
      icon: aspect === '9:16' ? 'smartphone' : 'film',
      title,
      owner: '我',
      shots: 0,
      members: 1,
      updated: '刚刚',
      status: '可编辑',
      progress: 8,
    });
    activeProjectId.value = id;
  }

  function addShot() {
    const projectShots = shots.value;
    const shot: Shot = {
      id: `s${Date.now()}`,
      projectId: activeProjectId.value,
      no: String(projectShots.length + 1),
      scene: '03',
      image: '新增画面',
      content: '',
      lens: '中景',
      move: '固定',
      actor: '演员',
      sound: '环境声',
      note: '备注',
      duration: 2,
      status: '草稿',
    };

    allShots.value = [...allShots.value, shot];
  }

  function updateShot(id: string, patch: Partial<Shot>) {
    const target = allShots.value.find(shot => shot.id === id && shot.projectId === activeProjectId.value);
    if (target) Object.assign(target, patch);
  }

  function duplicateShot(id: string) {
    const source = shots.value.find(shot => shot.id === id);
    if (!source) return;
    allShots.value = [
      ...allShots.value,
      {
        ...source,
        id: `s${Date.now()}`,
        no: String(shots.value.length + 1),
        status: '草稿',
      },
    ];
  }

  function removeShot(id: string) {
    const target = allShots.value.find(shot => shot.id === id && shot.projectId === activeProjectId.value);
    if (!target) return;
    const nextShots = allShots.value.filter(shot => shot.id !== id);
    renumberShots(nextShots.filter(shot => shot.projectId === target.projectId));
    allShots.value = nextShots;
  }

  function reorderShots(ids: string[]) {
    const byId = new Map(shots.value.map(shot => [shot.id, shot]));
    const orderedShots = ids.map(id => byId.get(id)).filter(Boolean) as Shot[];
    renumberShots(orderedShots);
    allShots.value = [
      ...allShots.value.filter(shot => shot.projectId !== activeProjectId.value),
      ...orderedShots,
    ];
  }

  function setColumnLabel(key: string, label: string) {
    columnLabels.value[key] = label;
  }

  function toggleColumn(key: string) {
    hiddenColumns.value = hiddenColumns.value.includes(key)
      ? hiddenColumns.value.filter(item => item !== key)
      : [...hiddenColumns.value, key];
  }

  function deleteColumn(key: string) {
    if (nonDeletableColumnKeys.includes(key)) return;
    if (!deletedColumns.value.includes(key)) deletedColumns.value.push(key);
  }

  function restoreColumns() {
    hiddenColumns.value = [];
    deletedColumns.value = [];
  }

  return {
    query,
    projects,
    activeProjectId,
    shots,
    schedules,
    contacts,
    hiddenColumns,
    deletedColumns,
    columnLabels,
    lensOptions,
    moveOptions,
    filteredProjects,
    totalDuration,
    setActiveProject,
    createProject,
    addShot,
    updateShot,
    duplicateShot,
    removeShot,
    reorderShots,
    setColumnLabel,
    toggleColumn,
    deleteColumn,
    restoreColumns,
  };
});
