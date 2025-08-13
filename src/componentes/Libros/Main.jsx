import FormularioLibros from "./Formulario";
import ListadoLibros from "./Listado";
export default function Libros(){

    return(
        <div className="Seccion">
            <FormularioLibros/>
            <ListadoLibros/>
        </div>
    )
}