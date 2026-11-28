
<script setup>
defineProps({
  success: String,
  error: String,
  loading: Boolean
})
</script>

<template>
  <div class="status-messages">
    <p v-if="success" class="message success" role="status">
      {{ success }}
    </p>

    <p v-if="error" class="message error" role="alert">
      {{ error }}
    </p>

    <p v-if="loading" class="message loading" role="status">
      Loading...
    </p>
  </div>
</template>
