import { createRouter, createWebHistory } from "vue-router";
import ListRecipes from "../components/ListRecipes.vue";

const routes = [
    {
      path: '/api/recipe/list',
      name: 'All',
      component: ListRecipes
    },
    {
      path: '/:id',
      name: 'Recipe',
      component: ListRecipes
    },
    {
      path: '/save',
      name: 'Recipe',
      component: ListRecipes
    },
    {
      path: '/update',
      name: 'Recipe',
      component: ListRecipes
    },
    {
      path: '/delete/:id',
      name: 'Recipe',
      component: ListRecipes
    }
  ]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
