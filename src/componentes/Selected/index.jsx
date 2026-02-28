import "./selected.estilos.css"

export function FormularioSelected ({ itens, ...rest}) {
    console.log(itens)
    return (
        <select {...rest} className="selected" defaultValue="">
            <option value="" disabled>
                Selecione uma opção
            </option>
            {itens.map(function (item) {
                return (
                    <option key={item.id} value={item.id}>{item.nome}</option>
                )
            })}
        </select>
    )
}