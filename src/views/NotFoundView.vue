<script setup>
import { RouterLink } from 'vue-router'
import PageHeader from '@/components/PageHeader.vue'
</script>

<template>
  <PageHeader title="Page not found" />
  <div class="card border-0 overflow-hidden">
    <div class="card-body py-10 lg:py-[60px] xl:py-[80px] px-8 text-center">
      <img src="/images/logo-icon.svg" alt="" class="mb-6 mx-auto w-32" />
      <p class="text-secondary-light">Sorry, the page you are looking for doesn't exist.</p>
      <RouterLink to="/" class="btn btn-primary-600 rounded-lg px-5 py-[11px] mt-10">What can I build?</RouterLink>
    </div>
  </div>
</template>
