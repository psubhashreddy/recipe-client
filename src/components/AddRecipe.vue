<template>
    <div>
    <form @submit.prevent="onSubmit" @reset="onReset" v-if="show">
      <div class="mb-3">
        <label class="form-label" for="input-name">Recipe Name:</label>
        <input
          class="form-control"
          id="input-name"
          v-model="form.name"
          type="text"
          required
          placeholder="Enter Recipe Name"
        >
      </div>

      <div class="mb-3">
        <label class="form-label" for="input-description">Recipe Description:</label>
        <input
          class="form-control"
          id="input-description"
          v-model="form.description"
          required
          placeholder="Enter Recipe Description"
        >
      </div>

      <div class="mb-3">
        <label class="form-label" for="input-foodtype">Food Type:</label>
        <select
          class="form-select"
          id="input-foodtype"
          v-model="form.foodtype"
          required
        >
          <option value="" disabled>Select a food type</option>
          <option v-for="foodtype in foodtypes" :key="foodtype" :value="foodtype">
            {{ foodtype }}
          </option>
        </select>
      </div>

      <button type="submit" class="btn btn-primary me-2">Add Recipe</button>
      <button type="reset" class="btn btn-danger">Reset</button>
    </form>
  </div>
</template>

<script>
    export default {
        data () {
            return {
                form: {
                  name: '',
                  description: '',
                  foodtypes: []
                },
                foodtypes: ['Vegetarian', 'Non-Vegetarian'],
                show:true
            }
        },
        methods: {
          onSubmit () {

          },
          onReset () {
            
          }
        }
    }
</script>