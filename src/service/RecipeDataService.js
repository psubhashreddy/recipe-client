import axios from "axios";

const RECIPE = "recipe";
const RECIPE_BASE_URL = (import.meta.env.VITE_RECIPE_API_URL || "http://localhost:8090").replace(/\/$/, "");
const RECIPE_API_URL = `${RECIPE_BASE_URL}/api/${RECIPE}`;

const api = axios.create({
    timeout: 10000
});

const encodeId = (id) => encodeURIComponent(String(id));

class RecipeDataService {
    retrieveAllRecipes() {
        return api.get(`${RECIPE_API_URL}/list`);
    }
    deleteRecipe(id) {
        return api.delete(`${RECIPE_API_URL}/delete/${encodeId(id)}`);
    }
    updateRecipe(recipe) {
        return api.put(`${RECIPE_API_URL}/update`, recipe);
    }
    addRecipe(recipe) {
        return api.post(`${RECIPE_API_URL}/save`, recipe);
    }
    getRecipe(id) {
        return api.get(`${RECIPE_API_URL}/${encodeId(id)}`);
    }
}

export default new RecipeDataService();