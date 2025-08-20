import {useState} from 'react';

export default function FormularioAutores(){
const [nombres, setNombres] = useState("");
const [apellidos, setApellidos] = useState("");

const guardar = (e) => {
    e.preventDefault;
}
    return(
            <div className="Formulario">
                <form action=""
                className='FormContenedor'
                onSubmit={(e) => guardar(e)}
                >
                    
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
                        <button type='submit'>Guardar</button>
                
                </form>
            </div>
        )
}