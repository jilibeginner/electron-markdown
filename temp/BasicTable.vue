<template>
    <FilterCom @reload="reload" @reset="reset"></FilterCom>
    <a-card>
        <a-table :dataSource="showData" :columns="columns"></a-table>
    </a-card>
</template>

<script setup>
import { computed, ref, onMounted, defineProps } from 'vue';
import FilterCom from './FilterCom.vue';
const showData = ref([]);
const props = defineProps({
    dataSource: {
        type: Array,
        default: () => [],
    },
    columns: {
        type: Array,
        default: () => [],
    },
});
const withAge = (age, ageArr) => {
    if (!ageArr.length) return true;
    let result = ageArr.find((item) => {
        return age >= item.split('-')[0] && age < item.split('-')[1];
    });
    return result;
};
const reload = (searchData) => {
    let ageArr = searchData.state.checkedList;
    let cityArr = searchData.stateCity.checkedList;
    console.log(ageArr);
    showData.value = props.dataSource.filter((item) => {
        if (cityArr.length) {
            return cityArr.includes(item.address) && withAge(item.age, ageArr);
        } else {
            return withAge(item.age, ageArr);
        }
    });
};
const reset = () => {
    showData.value = props.dataSource;
};
onMounted(() => { });
</script>