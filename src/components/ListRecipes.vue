<template>
    <div>
        <table class="table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Ingredients</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(recipe, index) in recipes" :key="recipe.id || index">
                    <td>
                        <router-link :to="`/api/recipe/${encodeURIComponent(recipe.id || index)}`">
                            {{ recipe.name }}
                        </router-link>
                    </td>
                    <td>
                        <ul v-for="(id, name) in recipe" :key="id">
                            <li v-if="name !== 'name' && name !== 'id'">{{ name }}: {{ id }}</li>
                        </ul>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
<script>
import RecipeDataService from "../service/RecipeDataService";

export default {
    name: "RecipeList",
    data() {
        return {
            recipes: [],
            message: null,
            RECIPE: "recipe"
        };
    },
    methods: {
        refreshRecipes() {
            RecipeDataService.retrieveAllRecipes(this.RECIPE).then(respone =>{
                this.recipes =  respone.data;
            });
        },
        deleteRecipeClicked(id) {
            RecipeDataService.deleteRecipe(id).then(response =>{
                this.message = response.data;
                this.refreshRecipes();
            });
        },
        updateRecipeClicked(recipe, id) {
            this.$router.push(`/recipes/${id}`);
        },
        addRecipeClicked() {
            this.$router.push(`/recipe/-1`);
        }
    },
    created() {
        this.refreshRecipes();
    }
};
</script>

<style scoped>
</style>