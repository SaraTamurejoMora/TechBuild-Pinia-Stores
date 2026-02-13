<script setup>
const emit = defineEmits(["removeComponent"]);

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
});

function remove() {
  emit("removeComponent", props.data.name);
}
</script>

<template>
  <li class="item">
    <span>{{ data.name }} - {{ data.price }}€</span>
    <button class="remove" @click="remove">X</button>
  </li>
</template>

<style scoped>
.item{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.remove{
  cursor: pointer;
}
</style>
