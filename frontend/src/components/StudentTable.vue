
<script setup>
defineProps({
  students: {
    type: Array,
    required: true
  },
  showDelete: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
})

defineEmits(['delete'])
</script>

<template>
  <div class="table-container">
    <table>
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Student ID</th>
          <th scope="col">Phone</th>
          <th scope="col">ZIP Code</th>
          <th v-if="showDelete" scope="col">Action</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="student in students"
          :key="student.studentId"
        >
          <td>{{ student.name }}</td>
          <td>{{ student.studentId }}</td>
          <td>{{ student.phone }}</td>
          <td>{{ student.zip }}</td>

          <td v-if="showDelete">
            <button
              class="danger-button"
              :disabled="loading"
              @click="$emit('delete', student)"
            >
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
