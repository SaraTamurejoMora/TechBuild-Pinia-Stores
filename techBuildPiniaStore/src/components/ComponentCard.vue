<script setup>

// props
const props = defineProps({
  producto: Object
});

// eventos
const emit = defineEmits(['add']);

function addComponente() {
  emit('add', props.producto);
}

</script>

<template>
  <li class="card">
    <img class="img" :src="producto.image" alt="" />

    <h3 class="name">{{ producto.name }}</h3>
    <p class="meta">{{ producto.type }}</p>

    <div class="bottom">
      <span class="price">{{ producto.price }}€</span>
      <button class="btn" @click="addComponente">Añadir</button>
    </div>
  </li>
</template>

