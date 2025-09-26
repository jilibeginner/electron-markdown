<template>
    <a-card>
        <section style="margin-bottom: 10px">
            年龄：
            <a-checkbox class="checkout-all" v-model:checked="state.checkAll" :indeterminate="state.indeterminate"
                @change="onCheckAllChange($event, 'age')">
                全选
            </a-checkbox>
            <a-checkbox-group v-model:value="state.checkedList" :options="plainOptions" />
            <a-button @click="onCheckAllChange({ target: { checked: false } }, 'age')" size="small">清空</a-button>
        </section>
        <section>
            城市：
            <a-checkbox class="checkout-all" v-model:checked="stateCity.checkAll"
                :indeterminate="stateCity.indeterminate" @change="onCheckAllChange($event, 'city')">
                全选
            </a-checkbox>
            <a-checkbox-group v-model:value="stateCity.checkedList" :options="cityOptions" />
            <a-button @click="onCheckAllChange({ target: { checked: false } }, 'city')" size="small">清空</a-button>
            <a-button style="margin: 0 10px" type="primary" size="small" @click="emitReload('manual')">查询</a-button>
            <a-button size="small" @click="emitReset">重置</a-button>
        </section>
    </a-card>
</template>
<script setup>
import { reactive, watch, onMounted } from 'vue';
const plainOptions = ['0-30', '30-60', '60-100'];
const cityOptions = ['Chongqing', 'Chengdu', 'Wuhan', 'Guangzhou'];
const state = reactive({
    indeterminate: true,
    checkAll: false,
    checkedList: [],
});
const stateCity = reactive({
    indeterminate: true,
    checkAll: false,
    checkedList: [],
});
const onCheckAllChange = (e, type) => {
    let operateObj = type === 'age' ? state : stateCity;
    let operateOptions = type === 'age' ? plainOptions : cityOptions;
    Object.assign(operateObj, {
        checkedList: e.target.checked ? operateOptions : [],
        indeterminate: false,
    });
};
watch(
    () => state.checkedList,
    (val) => {
        state.indeterminate = !!val.length && val.length < plainOptions.length;
        state.checkAll = val.length === plainOptions.length;
    }
);
watch(
    () => stateCity.checkedList,
    (val) => {
        stateCity.indeterminate = !!val.length && val.length < cityOptions.length;
        stateCity.checkAll = val.length === cityOptions.length;
    }
);

const emit = defineEmits(['reload', 'reset']);

const emitReload = (type) => {
    if (type === 'manual') {
        let searchAge = [];
        let searchCity = [];
        state.checkedList.forEach((item) => {
            const index = plainOptions.indexOf(item);
            searchAge.push(index);
        });
        stateCity.checkedList.forEach((item) => {
            const index = cityOptions.indexOf(item);
            searchCity.push(index);
        });
        window.history.replaceState(
            {},
            '',
            `?age=${searchAge.join('-')}&city=${searchCity.join('-')}`
        );
    }
    emit('reload', {
        state,
        stateCity,
    });
};
const emitReset = () => {
    onCheckAllChange({ target: { value: false } }, 'age');
    onCheckAllChange({ target: { value: false } }, 'city');
    emit('reset', null);
    window.history.replaceState({}, '', `?age=&city=`);
};

onMounted(() => {
    const params = new URLSearchParams(window.location.search);
    const paramsAge = params.get('age');
    const paramsCity = params.get('city');
    if (paramsAge) {
        const arr = paramsAge.split('-').map((item) => {
            return plainOptions[item];
        });
        Object.assign(state, {
            checkedList: arr.length ? arr : [],
            indeterminate: false,
        });
    }
    if (paramsCity) {
        const arr = paramsCity.split('-').map((item) => {
            return cityOptions[item];
        });
        Object.assign(stateCity, {
            checkedList: arr.length ? arr : [],
            indeterminate: false,
        });
    }
    emitReload();
});
</script>

<style scoped>
.read-the-docs {
    color: #888;
}

.ant-card {
    margin: 10px;
}

::v-deep(.checkout-all) {
    &.ant-checkbox-wrapper {
        border: none;
    }
}

::v-deep(.ant-checkbox-wrapper) {
    border: 1px solid gray;
    border-radius: 10px;
    margin-left: 10px;
    padding: 0px 4px;
}
</style>