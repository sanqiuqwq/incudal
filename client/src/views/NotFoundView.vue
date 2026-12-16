<script setup lang="ts">
import AuroraBackground from '@/components/ui/AuroraBackground.vue'
import GradientText from '@/components/ui/GradientText.vue'
import Meteors from '@/components/ui/Meteors.vue'
</script>

<template>
  <div class="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4">
    <AuroraBackground intensity="subtle" />
    <Meteors :number="8" />

    <div class="relative z-10 text-center">
      <h1 class="select-none text-[7rem] font-black leading-none tracking-tighter sm:text-[10rem]">
        <GradientText animate>404</GradientText>
      </h1>
      <p class="mt-2 text-sm text-themed-muted sm:text-base">{{ $t('error.notFound') }}</p>
      <RouterLink to="/" class="btn-primary mt-8 inline-flex">
        {{ $t('error.backHome') }}
      </RouterLink>
    </div>
  </div>
</template>
