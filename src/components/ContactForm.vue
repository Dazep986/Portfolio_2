<script setup lang="ts">
import { ref } from 'vue'
import emailjs from '@emailjs/browser'
import DraggableWindow from '@/components/DraggableWindow.vue'
import { LocalTranslator } from '@/composables/UseLocalTranslator'
import { useDevice, MediaQuery } from '@/composables/UseMediaQueries'

const props = defineProps<{
  onClose?: () => void
}>()

const form = ref({
  name: '',
  email: '',
  message: '',
  website: '',
})

const loading = ref(false)
const success = ref(false)
const error = ref(false)
const telUserItHoneyPot = ref(false)

const sendEmail = async () => {
  loading.value = true
  success.value = false
  error.value = false

  if (form.value.website) {
    return
  }

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID /* Service ID */,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID /* Template ID */,
      {
        from_name: form.value.name,
        from_email: form.value.email,
        message: form.value.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY /*Public key*/,
    )

    success.value = true
    form.value = { name: '', email: '', message: '', website: '' }
  } catch (e) {
    error.value = true
    console.log(e)
  } finally {
    loading.value = false
  }
}

const t = (s: string) => LocalTranslator.getLT(s)
</script>

<template>
  <DraggableWindow
    class="w-2/3 min-w-[calc(238px+4rem)] max-h-[80vh] flickAtStart"
    :onClose="props.onClose"
    id="contactWindow"
    :display-name="t('contactbutton')"
    center-at-start
    fullscreenable
    :dockable="useDevice().size > MediaQuery.sm"
  >
    <template v-slot:title>
      <h2 class="doto-text text-xl text-white text-center content-center max-h-[20vh]">
        {{ t('contactbutton') }}
      </h2>
    </template>
    <div class="p-8 overflow-y-auto space-scrollbar max-h-[60vh]">
      <form @submit.prevent="sendEmail">
        <input
          type="text"
          name="website"
          style="
            position: absolute;
            width: 0px;
            height: 0px;
            padding: 0;
            background-color: black;
            border: 0;
          "
          v-model="form.website"
          @focus="telUserItHoneyPot = true"
          @blur="telUserItHoneyPot = false"
        />
        <input v-model="form.name" placeholder="Nom" required />
        <input v-model="form.email" type="email" placeholder="Email" required />
        <textarea v-model="form.message" placeholder="Message" required />

        <button class="space-button h-12 w-min px-3 self-end doto-text" :disabled="loading">
          {{ loading ? t('sending') : t('send') }}
        </button>

        <p class="doto-text" v-if="success">{{ t('messagesent') }}</p>
        <p class="doto-text" v-if="error">{{ t('errorretry') }}</p>
        <p class="doto-text" v-if="telUserItHoneyPot">
          {{ t('honeypot') }}
        </p>
      </form>
    </div>
  </DraggableWindow>
</template>

<style scoped>
form {
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Champs */
input,
textarea {
  font-family: inherit;
  font-size: 1rem;
  padding: 0.75rem 0.9rem;
  border-radius: 6px;
  color: black;
  border: 1px solid #d0d0d0;
  background-color: #fff;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

input::placeholder,
textarea::placeholder {
  color: #999;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #6366f1; /* indigo */
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
}

textarea {
  min-height: 120px;
  resize: vertical;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Messages */
p {
  margin: 0;
  font-size: 0.95rem;
}

p:first-of-type {
  color: #16a34a; /* success */
}

p:last-of-type {
  color: #dc2626; /* error */
}
</style>
