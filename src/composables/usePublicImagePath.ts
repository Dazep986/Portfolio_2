import { useProjectStore } from '@/stores/projectStore'
export const path = () => {
  return '/project_images/' + useProjectStore().selectedData?.ressourcespath
}
