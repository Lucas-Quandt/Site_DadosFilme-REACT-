import './App.css' 
import Titulo from './Titulo' 
import Filmes from './Filmes'
 
function App() { 
 
 return ( 
 
   <div> 

     <Titulo /> 

     <Filmes 
        titulo="Vingadores: Ultimato" 
        genero="Ação" 
        ano="2019"
        diretor="Anthony Russo" 
        duracao="181 minutos"
        nota="⭐⭐⭐⭐"
        plataforma="Netflix"
        posterUrl="https://img.elo7.com.br/product/zoom/266036C/big-poster-filme-vingadores-ultimato-lo47-tamanho-90x60-cm-vingadores.jpg"
      />

      <Filmes 
        titulo="Titanic" 
        genero="Romance" 
        ano="1997"
        diretor="James Cameron" 
        duracao="195 minutos"
        nota="⭐⭐⭐⭐⭐"
        plataforma="Netflix"
        posterUrl="https://m.media-amazon.com/images/I/91WlTjCgu4L.jpg"
      />

      <Filmes 
        titulo="Jurassic Park" 
        genero="Aventura" 
        ano="1993"
        diretor="Steven Spielberg" 
        duracao="⭐⭐⭐"
        nota="181 minutos"
        plataforma="Netflix"
        posterUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVk8BfwPeGAq952VO-f9od-d9hb-PQQUEo0Q&s"
      />
 
   </div> 
 
 ) 
 
} 
 
export default App