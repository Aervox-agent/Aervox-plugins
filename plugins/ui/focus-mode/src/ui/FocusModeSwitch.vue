<script setup lang="ts">
import { BookOpen } from 'lucide-vue-next';
import { AervoxSwitch } from '@aervox/ui/primitives';
import { useFocusModeState } from './plugin-state';
const { focusModeEnabled, setFocusModeEnabled } = useFocusModeState();
</script>

<template>
  <label
    class="floating-study-switch-wrap"
    :class="{ on: focusModeEnabled }"
    :title="focusModeEnabled ? '引导式学习已开启（点击关闭）' : '引导式学习已关闭（点击开启）'"
  >
    <BookOpen :size="15" class="study-switch-icon" />
    <span class="study-switch-label">引导式学习</span>
    <AervoxSwitch
      :model-value="focusModeEnabled"
      :aria-label="focusModeEnabled ? '关闭引导式学习' : '开启引导式学习'"
      @update:model-value="setFocusModeEnabled"
    />
  </label>
</template>
