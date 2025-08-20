import {useState} from 'react';
import { useEffect } from 'react';


function TarjetaLibros({titulo,isbn,generos,sinopsis,autor,eliminar}){
    return(
        <div className='Tarjeta'>
            <span 
                className='Eliminar'
                onClick={() => eliminar()}
            ></span>
            <span>{isbn} - {titulo}</span>
            <span>{generos}</span>
            <span>{sinopsis}</span>
            <span>{autor.apellido} - {autor.nombre}</span>
        </div>
    )
}
export default function ListadoLibros({libros}){
    return(
        <div className="Listado">
            {libros.map((libro, index)=>
                <TarjetaLibros
                key={libro._id}
                titulo={libro.titulo}
                isbn={libro.isbn}
                generos={libros.generos}
                sinopsis={libro.sinopsis}
                autor={libro.autor}
                eliminar={()=>eliminar(libro._id)}
                />
            )}
        </div>
    )
}