
function Filmes(props) {

    return(
        <div className="Filmes">

            <div className="info">
           
            <p>Titulo:{props.titulo}</p>
            <p>Gênero: {props.genero}</p>
            <p>Ano: {props.ano}</p>
            <p>Diretor: {props.diretor}</p>
            <p>Duração: {props.duracao}</p>
            <p>Nota: {props.nota}</p>
            <p>Plataforma: {props.plataforma}</p>
        </div>
            <img src={props.posterUrl} alt="poster" className="poster" />
        </div>
    );
}

export default Filmes