<template>
  <router-view/>
</template>

<style>
*{
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #000;
}

a {
  text-decoration: none;
}

.text-cut1{
	overflow:hidden; text-overflow:'更多';display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1;
}
.text-cut2{
	overflow:hidden; text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;
}

</style>
