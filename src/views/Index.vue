<template>
    <h1 class="text-red-700 text-[2rem]">You did it!</h1>
    <router-link :to="{name: 'login-page'}" class="text-blue-500 underline">Click here</router-link>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
</template>

<script>
export default {
    name: 'index'
}
</script>