import { selector } from '@/stores/spaceStore'
export const path = () => {
  return '/project_images/' + selector.selectedObject?.data?.ressourcespath
}
