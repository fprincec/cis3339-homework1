
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useStudentStore } from '../stores/students'
import StatusMessage from '../components/StatusMessage.vue'
import StudentTable from '../components/StudentTable.vue'

const studentStore = useStudentStore()

const searchName = ref('')
const activeSearch = ref('')
const successMessage = ref('')
const errorMessage = ref('')
const loading = ref(false)

const newStudent = reactive({
  name: '',
  studentId: '',
  phone: '',
  zip: ''
})

async function runAction(action) {
  loading.value = true
  successMessage.value = ''
  errorMessage.value = ''

  try {
    await action()
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    loading.value = false
  }
}

async function searchStudent() {
  await runAction(async () => {
    await studentStore.fetchStudents(searchName.value.trim())
    activeSearch.value = searchName.value.trim()
  })
}

async function showAllStudents() {
  await runAction(async () => {
    await studentStore.fetchStudents()
    searchName.value = ''
    activeSearch.value = ''
  })
}

async function addStudent() {
  await runAction(async () => {
    const result = await studentStore.addStudent(newStudent)

    successMessage.value = result.message

    Object.assign(newStudent, {
      name: '',
      studentId: '',
      phone: '',
      zip: ''
    })

    await studentStore.fetchStudents()

    searchName.value = ''
    activeSearch.value = ''
  })
}

async function deleteStudent(student) {
  if (!window.confirm(`Delete ${student.name}?`)) {
    return
  }

  await runAction(async () => {
    const result = await studentStore.deleteStudent(
      student.studentId
    )

    successMessage.value = result.message

    await studentStore.fetchStudents(activeSearch.value)
  })
}

onMounted(showAllStudents)
</script>

<template>
  <section>
    <h1>Student Management</h1>

    <StatusMessage
  :success="successMessage"
  :error="errorMessage"
  :loading="loading"
/>

    <h2>Search for a Student</h2>

    <form @submit.prevent="searchStudent">
      <label for="searchName">Student Name:</label>

      <input
        id="searchName"
        v-model="searchName"
        type="text"
        placeholder="Enter student name"
        required
      />

      <button type="submit" :disabled="loading">
        Search
      </button>

      <button
        type="button"
        @click="showAllStudents"
        :disabled="loading"
      >
        Show All
      </button>
    </form>

    <h2>Add a Student</h2>

    <form @submit.prevent="addStudent">
      <div>
        <label for="name">Name:</label>
        <input
          id="name"
          v-model.trim="newStudent.name"
          type="text"
          required
        />
      </div>

      <div>
        <label for="studentId">Student ID:</label>
        <input
          id="studentId"
          v-model.trim="newStudent.studentId"
          type="text"
          required
        />
      </div>

      <div>
        <label for="phone">Phone:</label>
        <input
          id="phone"
          v-model.trim="newStudent.phone"
          type="tel"
          required
        />
      </div>

      <div>
        <label for="zip">ZIP Code:</label>
        <input
          id="zip"
          v-model.trim="newStudent.zip"
          type="text"
          required
        />
      </div>

      <button type="submit" :disabled="loading">
        Add Student
      </button>
    </form>

    <h2>Results</h2>

    <p v-if="!loading && !studentStore.students.length">
      No students found.
    </p>

    <StudentTable
  v-if="studentStore.students.length"
  :students="studentStore.students"
  :loading="loading"
  :show-delete="true"
  @delete="deleteStudent"
/>
  </section>
</template>
