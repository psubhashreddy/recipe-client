<template>
    <div v-if="message" class="alert alert-success">
                {{message}}

    </div>
</template>

<script>
export default {
    name: "RecipeError"
}
</script>

<style scoped>
    
</style>