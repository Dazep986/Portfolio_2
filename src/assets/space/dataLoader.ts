import data from '@/assets/json/projectsData.json'
import { System } from './solarSystem/system'
import type { RawData, TypedData } from '@/types/objectData'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import { useProjectStore } from '@/stores/projectStore'
import type Context from './Context'

//load data from json and translate to locale

export default class dataLoader {
  locale = LocalTranslator.locale

  // Generate systems from projects data (json)
  // Looping from categories to systems and projects to planets

  generateSystemsFromData(systems: System[], ctx: Context): System[] {
    this.loadData()

    const _data = enrichData(data as unknown as RawData) as TypedData
    const localeData = _data[this.locale]

    if (!localeData) return systems

    for (let i = 0; i < localeData.categories.length; i++) {
      const category = localeData.categories[i]
      if (!category) continue

      const system = new System(i, ctx, category.name)
      system.name = category.name || 'Error while loading category name'

      if (category.projects) {
        for (const projData of Object.values(category.projects)) {
          system.push(projData)
        }
      }

      const castedSunData = category
      system.setSunData(castedSunData)

      systems.push(system)
    }

    return systems
  }

  loadData() {
    const _data = enrichData(data as RawData) as TypedData
    useProjectStore().registerProjects(_data)
  }
}

export function enrichData(data: RawData): TypedData {
  const result: TypedData = {}

  for (const lang in data) {
    result[lang] = {
      categories: data[lang]!.categories.map((cat) => ({
        ...cat,
        type: 'CategoryData',
        ressourcespath: `${cat.slug}/`,
        projects: cat.projects.map((proj) => ({
          ...proj,
          type: 'ProjectData',
          ressourcespath: `${cat.slug}/${proj.slug}/`,
        })),
      })),
    }
  }

  return result
}
