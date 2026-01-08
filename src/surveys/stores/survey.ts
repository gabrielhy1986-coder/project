import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Question } from '../types/survey'
import axios from 'axios'

export const useSurveyStore = defineStore('survey', () => {
  const title = ref('')
  const header = ref('')
  const questions = ref<Question[]>([])
  const selectedId = ref<string | null>(null)

  const publishSurvey = async () => {
    try {// 1. Filtramos las preguntas: solo aquellas que tienen un label (título) no vacío
    const validQuestions = questions.value
      .filter(q => q.label.trim() !== '')
      .map((q, index) => ({
        ...q,
        order: index // Opcional: Re-calculamos el orden para que sea consecutivo
      }));

    // 2. Validamos si hay al menos una pregunta válida antes de enviar
    if (validQuestions.length === 0) {
      alert('Debes agregar al menos una pregunta con para publicar.');
      return;
    }

      const payload = {
        title: title.value,
        header: header.value,
        questions: validQuestions
      };

      const response = await axios.post('http://localhost:4000/flexisurvey/survey/save', payload);
      
      alert('¡Encuesta publicada con éxito!');
      console.log('Respuesta del servidor:', response.data);
    } catch (error) {
      console.error('Error al publicar:', error);
      alert('Hubo un error al conectar con el servidor.');
    }
  }
    
  const selectedQuestion = computed(() => 
    questions.value.find(q => q.id === selectedId.value) || null
  )

  const addQuestion = (type: Question['type']) => {
    const id = crypto.randomUUID()
    const newQuestion: Question = {
      id,
      type,
      label: '',
      required: false,
      order: questions.value.length,
      options: (type === 'radio' || type === 'checkbox') ? [''] : undefined
    }
    questions.value.push(newQuestion)
    selectedId.value = id 
  }

  const removeQuestion = (id: string) => {
    questions.value = questions.value.filter(q => q.id !== id)
    if (selectedId.value === id) selectedId.value = null
  }

  const addOption = (questionId: string) => {
    const q = questions.value.find(q => q.id === questionId)
    if (q && q.options) q.options.push('')
  }

  const removeOption = (questionId: string, optIndex: number) => {
    const q = questions.value.find(q => q.id === questionId)
    if (q && q.options && q.options.length > 1) q.options.splice(optIndex, 1)
  }

  return { 
    title, header, questions, selectedId, selectedQuestion,
    addQuestion, removeQuestion, addOption, removeOption, publishSurvey, 
  }
})