<script setup>
import { ref, watch } from 'vue'
import { MAX_QUANTITY, toQuantity } from '@/utils/inventory'

const props = defineProps({
  modelValue: { type: Number, required: true },
  itemName: { type: String, required: true },
  compact: Boolean,
})
const emit = defineEmits(['update:modelValue', 'done'])

const input = ref(null)
const draft = ref(String(props.modelValue))
watch(() => props.modelValue, (value) => (draft.value = String(value)))

// Typing is applied on Enter or when leaving the box, so clearing it to
// type a new number doesn't remove the item halfway through.
function commit() {
  const quantity = toQuantity(draft.value)
  if (quantity === null) draft.value = String(props.modelValue)
  else {
    draft.value = String(quantity)
    if (quantity !== props.modelValue) emit('update:modelValue', quantity)
  }
}

// Counts from the box rather than the prop, which lags behind very fast clicks.
function step(amount) {
  const quantity = toQuantity((toQuantity(draft.value) ?? props.modelValue) + amount)
  draft.value = String(quantity)
  emit('update:modelValue', quantity)
}

defineExpose({
  focus() {
    input.value?.focus()
    input.value?.select()
  },
})

const button =
  'flex h-9 shrink-0 items-center justify-center rounded-lg border border-neutral-300 text-sm font-medium text-neutral-600 hover:border-primary-600 hover:text-primary-600 dark:border-neutral-500 dark:text-neutral-200'
</script>

<template>
  <div class="flex min-w-0 items-center gap-1.5">
    <button type="button" :class="[button, 'w-9']" :aria-label="`Remove 1 ${itemName}`" @click="step(-1)">
      <i class="ri-subtract-line"></i>
    </button>
    <input
      ref="input"
      v-model="draft"
      type="number"
      inputmode="numeric"
      min="0"
      :max="MAX_QUANTITY"
      class="form-control h-9 !px-1 text-center text-sm"
      :class="compact ? '!w-20' : '!w-24 min-w-0 shrink'"
      :aria-label="`Quantity of ${itemName}`"
      @change="commit"
      @keydown.enter.prevent="commit(), emit('done')"
    />
    <button
      v-for="amount in compact ? [1] : [1, 16, 64]"
      :key="amount"
      type="button"
      :class="[button, compact ? 'w-9' : 'px-2.5']"
      :aria-label="`Add ${amount} ${itemName}`"
      @click="step(amount)"
    >
      <i v-if="compact" class="ri-add-line"></i>
      <template v-else>+{{ amount }}</template>
    </button>
  </div>
</template>
