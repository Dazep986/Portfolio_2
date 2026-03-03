<script setup lang="ts">
import { path } from '@/composables/usePublicImagePath'
import GlassButton from '../GlassButton.vue'
import FullscreenableImage from '../FullscreenableImage.vue'

const githubPath = import.meta.env.VITE_GITHUB_PATH
</script>

<template>
  <section class="p-5">
    <div class="content">
      <FullscreenableImage
        :src="path() + 'Movie_Collection_App_0.png'"
        alt="Movie Collection App"
        class="project-image"
      />

      <div class="project-description">
        <p class="funnel-text">
          Application permettant de <strong>scanner des codes-barres</strong> afin de rechercher
          automatiquement des films édités en <strong>DVD</strong> et les ajouter à une
          <strong>bibliothèque personnelle</strong>.
        </p>

        <p class="funnel-text">
          En cas d’échec de l’API, une recherche manuelle est disponible ainsi qu’un mode hors ligne
          permettant d’ajouter un film via son titre et une photo de jaquette.
        </p>

        <p class="funnel-text">
          Les images sont compressées et optimisées pour limiter l’espace de stockage, et un moteur
          de recherche intelligent basé sur des mots-clés permet de retrouver rapidement un titre.
        </p>

        <p class="note funnel-text italic">Images disponibles dans le Dock.</p>

        <div class="tech-stack doto-text">
          <div>
            <h3>Technologies</h3>
            <div class="flex">
              <img style="width: 20px; height: 20px" src="/public/tags/flutter.webp" class="mr-5" />
              <p>Flutter · API DVDfr</p>
            </div>
          </div>

          <div>
            <h3>Langage</h3>
            <div class="flex">
              <img style="width: 20px; height: 20px" src="/public/tags/dart.png" class="mr-5" />
              <p>Dart</p>
            </div>
          </div>
        </div>

        <div class="actions">
          <a
            class="space-button glass-effect"
            style="padding: 0 0.5rem; display: flex; align-items: center"
            target="blank"
            :href="githubPath + 'movie_collection_app'"
          >
            <img style="width: 40px; height: 40px" src="/public/tags/github.svg"
          /></a>

          <a href="/public/download/movie_collection_app.apk" download="movie_collection_app.apk"
            ><GlassButton class="p-5 w-max">Télécharger l'apk</GlassButton></a
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
strong {
  font-style: normal !important;
  font-weight: 700 !important;
}

.project-card {
  padding: 2rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
}

.content {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: flex-start;
}

.project-image {
  flex: 1;
  max-width: 200px;
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
}

.project-description {
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.project-description p {
  line-height: 1.6;
  opacity: 0.9;
}

.note {
  font-size: 0.85rem;
  opacity: 0.6;
}

.tech-stack {
  display: flex;
  gap: 3rem;
  margin-top: 1rem;
}

.tech-stack h3 {
  margin-bottom: 0.25rem;
  font-weight: 900;
  font-size: 1.2rem;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
}

.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.2rem;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s ease;
  border: none;
}

.btn img {
  width: 24px;
  height: 24px;
}

.btn.primary {
  background: linear-gradient(135deg, #5f9cff, #7c4dff);
  color: white;
}

.btn.primary:hover {
  transform: translateY(-2px);
  opacity: 0.9;
}

.btn.secondary {
  background: rgba(255, 255, 255, 0.08);
}

.btn.secondary:hover {
  background: rgba(255, 255, 255, 0.15);
}

strong {
  font-weight: bolder;
}
</style>
