<script setup lang="ts">
defineProps<{
  currentStep: number
  totalSteps: number
}>()
</script>

<template>
  <div class="step-indicator">
    <div
      v-for="i in totalSteps"
      :key="i - 1"
      class="step-dot"
      :class="{ active: i - 1 === currentStep }"
    />
  </div>
</template>

<style scoped>
.step-indicator {
  display: flex;
  gap: 4px;
  justify-content: center;
  flex-wrap: wrap;
  padding: 12px 0;
}

.step-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--border);
  transition: background 0.08s, box-shadow 0.08s;
}

.step-dot.active {
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent-glow);
}

@media (max-width: 600px) {
  .step-dot {
    width: 10px;
    height: 10px;
  }
}
</style>
