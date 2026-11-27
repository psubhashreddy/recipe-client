<template>
  <div id="app">
    <div class="container">
      <RecipeHeader />
      <AddRecipe />
      <ListRecipes />
      <router-view/>
    </div>
    
  </div>
</template>

<script>
  import RecipeHeader from './components/layout/Header.vue';
    import AddRecipe from './components/AddRecipe.vue'
    import ListRecipes from "./components/ListRecipes.vue";
  
  export default {
    components: {
      RecipeHeader,
      AddRecipe,
      ListRecipes
    }
  }
</script>

<style scoped>
  #app {
    font-family: 'Avenir', Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
  }
  #nav {
    padding: 30px;
  }

</style>
