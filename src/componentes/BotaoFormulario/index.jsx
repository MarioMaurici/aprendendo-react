import "./botao-formulario.estilos.css"

export function BotaoFormulario (props) {
    return (
        <button className="botao-formulario" {...props}>
            {props.children}
        </button>
    )
}