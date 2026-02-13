<script setup>
import { ref } from "vue";
import ComponentCard from "@/components/ComponentCard.vue";
import NavBar from "@/components/NavBar.vue";
import CurrentBuildWidget from "@/components/CurrentBuildWidget.vue";

import { useHardwareStore } from "../stores/useHardwareStore.js";
import { useBuildStore } from "../stores/useBuildStore.js";

const active = ref(false);

const hardwareStore = useHardwareStore();
const buildStore = useBuildStore();

hardwareStore.loadHardware();
</script>

<template>
  <NavBar @openCart="active = true" />

  <div class="container">
    <CurrentBuildWidget :active="active" @close="active = false" />

    <ul class="grid">
      <ComponentCard
        v-for="producto in hardwareStore.hardware"
        :key="producto.name"
        :producto="producto"
        @add="buildStore.addComponent"
      />
    </ul>
  </div>
</template>

