import { groupBy } from "lodash";

// Acordarme de instalar el lodash porque si no da error
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useBuildStore = defineStore('BuildStore', () => {

    // state
    const components = ref([]);

    // getters
    const isEmpty = computed(() => components.value.length === 0)
    const totalPrice = computed(() => components.value.reduce((total, component) => total + component.price, 0 ));
    
    const groupedByType = computed(() => {
        const grouped = groupBy(components.value, (component) => component.type);
        const sorted = Object.keys(grouped).sort();
        let inOrder = {};

        sorted.forEach((key) => (inOrder[key] = grouped[key]));

        return inOrder;
    })

    //actions
    function addComponent (component) {
        components.value.push(component)
        console.log('component added', components.value)
    }

    function removeComponent (name) {
        const componentIndex = components.value.findIndex(c => c.name === name);

        if(componentIndex != -1) {
            components.value.splice(componentIndex, 1);
        }
    }


  function resetBuild() {
  components.value = [];
  }


    return { components, addComponent, removeComponent, groupedByType, isEmpty, totalPrice, resetBuild }
});