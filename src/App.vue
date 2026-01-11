<template>
  <ThemeProvider>
    <div id="app">
      <div class="router-content x-4 max-w-4axl mx-auto w-full">
        <router-view />
      </div>
      <Footer/>
    </div>
  </ThemeProvider>
</template>

<script setup>
import ThemeProvider from './components/Layout/ThemeProvider.vue'
import Footer from './components/common/footer.vue';
</script>

<style scoped>
#app {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.router-content {
  position: relative;
  z-index: 1;
  flex: 1;
}
</style>

