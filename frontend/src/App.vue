
<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <p>CIS 3339 | Enterprise Applications</p>

    <h1>Student Management System</h1>

    <nav aria-label="Main navigation">
      <RouterLink to="/">Students</RouterLink>

      <RouterLink to="/courses">Courses</RouterLink>

      <RouterLink to="/enrollments">Enrollments</RouterLink>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>
