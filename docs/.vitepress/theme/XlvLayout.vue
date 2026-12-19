<script setup>
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import XlvRaw from './XlvRaw.vue'

const { frontmatter } = useData()
const Layout = DefaultTheme.Layout
</script>

<template>
  <XlvRaw v-if="frontmatter.layout === 'xlv-raw'">
    <Content />
  </XlvRaw>
  <Layout v-else />
</template>
