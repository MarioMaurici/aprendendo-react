import './formulario-de-evento.estilos.css';
import { CampoDeEntrada } from "../CampoDeEntrada";
import { CampoDeFormulario } from "../CampoDeFormulario";
import { Label } from "../Label";
import { TituloFormulario } from "../TituloFormulario";
import { FormularioSelected } from '../Selected';
import { BotaoFormulario } from '../BotaoFormulario';

export function FormularioDeEvento ({temas, aoSubmeter}) {

  function aoFormSubmetido (formData) {
    console.log('Evento submetido', formData)
    const evento = {
      titulo: formData.get('nome'),
      capa: formData.get('capa'),
      data: new Date(formData.get('dataEvento')),
      tema: temas.find(function (item){
        return item.id == formData.get('tema')
      }) 
    }
    console.log(evento)
    aoSubmeter(evento)
  }
  return (
    <form className="form-evento" action={aoFormSubmetido}>
      <TituloFormulario>
        Preencha para criar um evento:
      </TituloFormulario>
      <div className='campos'>
        <CampoDeFormulario>
          <Label htmlFor="nome">
            Qual o nome do evento?
          </Label>
          <CampoDeEntrada id='nome' placeholder='Summer Dev Hits' name='nome'/>
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="capa">
            Qual o endereço da imagem de capa?
          </Label>
          <CampoDeEntrada id='capa' placeholder='https://...' name='capa'/>
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="dataEvento">
            Data do Evento
          </Label>
          <CampoDeEntrada id='dataEvento' type='date' name='dataEvento'/>
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">
            Tema do Evento
          </Label>
          <FormularioSelected id="tema" name="tema" itens={temas}/>
        </CampoDeFormulario>
      </div>
      <div className='acoes'>
        <CampoDeFormulario>
          <BotaoFormulario>
            Criar Evento
          </BotaoFormulario>
        </CampoDeFormulario>
      </div>
    </form>
  )
}