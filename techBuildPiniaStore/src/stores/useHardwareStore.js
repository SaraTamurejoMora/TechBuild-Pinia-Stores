import { defineStore } from "pinia";
import { ref } from "vue";

export const useHardwareStore = defineStore('HardwareStore', () => {

    // state
    const hardware = ref([]);

    // actions
    async function loadHardware() {
        const data = await import("../data/hardware.json");
        hardware.value = data.default;
    }

    return { hardware, loadHardware };

});
