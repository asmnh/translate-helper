<template>
  <table class="translation-list">
    <thead>
      <tr>
        <th @click="setSortBy('key')">Key</th>
        <th v-for="lang in langs" :key="lang" @click="setSortBy(lang)">
          {{ lang }}
        </th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <translation-row
        v-for="translation in sortedList"
        :key="translation.key"
        :item="translation"
        :languages="langs"
      />
    </tbody>
  </table>
</template>

<script lang="ts">
import type { TT } from "@/state/translations";
import { computed, defineComponent, ref, type PropType } from "vue";
import TranslationRow from "./TranslationRow.vue";

export default defineComponent({
  setup(props) {
    const sortColumn = ref<string>();
    const descending = ref(false);
    function setSortBy(column: string) {
      descending.value = column === sortColumn.value && !descending.value;
      sortColumn.value = column;
    }
    const sortedList = computed(() => {
      const column = sortColumn.value;
      if (column === undefined) return props.translations;
      const direction = descending.value ? -1 : 1;
      return props.translations.slice().sort((left, right) =>
        direction * (left[column] ?? "").localeCompare(right[column] ?? "")
      );
    });

    return {
      items: props.translations,
      langs: props.languages,
      sortedList,
      setSortBy,
    };
  },
  components: {
    TranslationRow,
  },
  props: {
    translations: {
      type: Array as PropType<TT[]>,
      required: true,
    },
    languages: {
      type: Array as PropType<string[]>,
      required: true,
    },
  },
});
</script>

<style lang="scss" scoped>
.translation-list {
  width: 100%;
  td,
  th {
    padding: 5px;
  }
  th {
    font-weight: bold;
    text-transform: uppercase;
  }
}
</style>
