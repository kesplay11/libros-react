import {useState} from 'react';

export default function FormularioAutores(){
const [nombres, setNombres] = useState("");
const [apellidos, setApellidos] = useState("");

    return(
            <div className="Formulario">
                <div className="FormContenedor">
                    <input 
                        type="text" 
                        placeholder="Nombres"
                        value={nombres}
                        onChange={(e)=>setNombres(e.target.value)}
                    />
                    <input 
                    type="text"
                    placeholder="Apellidos"
                    value={apellidos}
                    onChange={(e)=>setApellidos(e.target.value)}
                    />
                    <button>Guardar</button>
                </div>
            </div>
        )
}