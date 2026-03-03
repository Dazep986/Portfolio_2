import data from '@/assets/json/projectsData.json'
import { System } from './solarSystem/system'
import p5 from 'p5'
import type { ObjectData } from '@/types/objectData'
import translations from '@/assets/json/translations.json'

type Locale = 'fr' | 'en'

//load data from json and translate to locale

export default class dataLoader {
  locale: Locale = navigator.language == 'fr-FR' ? 'fr' : 'en'

  // Generate systems from projects data (json)
  // Looping from categories to systems and projects to planets

  generateSystemsFromData(systems: System[], p: p5): System[] {
    for (let i = 0; i < data[this.locale].categories.length; i++) {
      const system = new System(i, p, data[this.locale].categories[i]?.name)
      system.name = data[this.locale].categories[i]?.name || 'Error while loading category name'

      if (
        data &&
        data[this.locale].categories[i] != undefined &&
        data[this.locale].categories[i]?.projects != undefined
      ) {
        for (const projData of Object.values(data[this.locale].categories[i]!.projects)) {
          const castedData = projData as ObjectData
          castedData.ressourcespath =
            data[this.locale]!.categories[i]!.slug + '/' + projData.slug + '/'
          system.push(castedData)
        }
      }
      const castedSunData = data[this.locale].categories[i] as ObjectData
      castedSunData.ressourcespath = data[this.locale]!.categories[i]!.slug + '/'
      system.setSunData(castedSunData)

      systems.push(system)
    }
    return systems
  }

  //Get localized text from translations json
  static getLT(key: string): string {
    const locale: Locale = navigator.language == 'fr-FR' ? 'fr' : 'en'
    return (translations[locale] as Record<string, string>)[key] || key
  }
}
