import {useState} from 'react';
import { useEffect } from 'react';


function TarjetaAutor({apellido, nombre}){
    return(
        <div className='Tarjeta'>
            <span>Nombre: {nombre}</span>
            <span>Apellido: {apellido}</span>
        </div>
    )
}
export default function ListadoAutores({autores}){
    return(
        <div className="Listado">
            {Autores.map((autor, index)=>
                <TarjetaAutor
                key={autor._id}
                nombre={autor.nombre}
                apellido={autor.apellido}
                />
            )}
        </div>
    )
}