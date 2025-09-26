<script setup>
import data from './data.js';
import FilterCom from './components/FilterCom.vue';
import BasicTable from './components/BasicTable.vue';
const columns = [
    {
        title: 'Id',
        dataIndex: 'id',
    },
    {
        title: 'Name',
        dataIndex: 'name',
    },
    {
        title: 'Age',
        dataIndex: 'age',
    },
    {
        title: 'City',
        dataIndex: 'address',
    },
];
</script>

<template>
    <div>
        <!-- 原本打算写成类似的组件，但需要考虑的点太多，暂时没有时间 -->
        <!-- https://help.jeecg.com/component/BasicTable -->
        <BasicTable :dataSource="data" :columns="columns" />
    </div>
</template>

<style scoped>
.logo {
    height: 6em;
    padding: 1.5em;
    will-change: filter;
    transition: filter 300ms;
}

.logo:hover {
    filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
    filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
