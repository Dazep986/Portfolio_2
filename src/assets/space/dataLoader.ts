import data from '@/assets/json/projectsData.json'
import { System } from './solarSystem/system'
import type { ObjectData, ProjectData, CategoryData } from '@/types/objectData'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import type Context from './Context'

type ProjectTranslations = Record<string, { categories: CategoryData[] }>
//load data from json and translate to locale

export default class dataLoader {
  locale = LocalTranslator.locale

  // Generate systems from projects data (json)
  // Looping from categories to systems and projects to planets

  generateSystemsFromData(systems: System[], ctx: Context): System[] {
    const _data = enrichData(data as unknown as RawData) as ProjectTranslations
    const localeData = _data[this.locale]

    if (!localeData) return systems // TypeScript sait que localeData existe

    for (let i = 0; i < localeData.categories.length; i++) {
      const category = localeData.categories[i]
      if (!category) continue // TS sait que category existe ensuite

      const system = new System(i, ctx, category.name)
      system.name = category.name || 'Error while loading category name'

      if (category.projects) {
        for (const projData of Object.values(category.projects)) {
          const castedData = projData as ObjectData
          castedData.ressourcespath = `${category.slug}/${castedData.slug}/`
          system.push(castedData)
        }
      }

      const castedSunData = category as CategoryData
      castedSunData.ressourcespath = `${category.slug}/`
      system.setSunData(castedSunData)

      systems.push(system)
    }

    return systems
  }
}

type RawProject = Omit<ProjectData, 'type'>

type RawCategory = Omit<CategoryData, 'type' | 'projects'> & {
  projects: RawProject[]
}

type RawData = {
  [lang: string]: {
    categories: RawCategory[]
  }
}

function enrichData(data: RawData): Record<string, { categories: CategoryData[] }> {
  const result: Record<string, { categories: CategoryData[] }> = {}

  for (const lang in data) {
    result[lang] = {
      categories: data[lang]!.categories.map((cat) => ({
        ...cat,
        type: 'CategoryData',
        projects: cat.projects.map((proj) => ({
          ...proj,
          type: 'ProjectData',
        })),
      })),
    }
  }

  return result
}
