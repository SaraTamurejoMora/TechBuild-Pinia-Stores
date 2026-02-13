<script setup>
import { useBuildStore } from "../stores/useBuildStore.js";

defineProps({
  active: Boolean,
});

const emit = defineEmits(["close"]);

const buildStore = useBuildStore();


</script>

<template>
  <div v-if="active" class="overlay" @click.self="$emit('close')">
    <div class="panel">
      <div class="panelHeader">
        <h3 class="panelTitle">Carrito</h3>
        <button class="closeBtn" @click="$emit('close')">X</button>
      </div>

      <div v-if="buildStore.components.length">
        <ul>
          <li v-for="(items, type) in buildStore.groupedByType" :key="type" class="group">
            <span class="groupName"><strong>{{ type }}</strong></span>

            <ul>
              <li v-for="comp in items" :key="comp.name + comp.price" class="item">
                <span>{{ comp.name }} - {{ comp.price }}€</span>
                <button class="removeBtn" @click="buildStore.removeComponent(comp.name)">X</button>
              </li>
            </ul>
          </li>
        </ul>

        <div class="total">
          <span>Total</span>
          <strong>{{ buildStore.totalPrice }}€</strong>
        </div>

        <div class="actions">

        <!--Me da error con el $reset asi que lo he cambiado a otra funcion -->
          <button class="btn btnGhost" @click="buildStore.resetBuild()">Vaciar</button>

          <button class="btn" @click="$emit('close')">Cerrar</button>
        </div>
      </div>

      <div v-else class="muted">
        <em>No hay componentes</em>
      </div>
    </div>
  </div>
</template>



