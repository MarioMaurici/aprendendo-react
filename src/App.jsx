import './App.css'
import { FormularioDeEvento } from './componentes/FormuarioDeEvento'
import { Banner } from './componentes/Banner'
import { Tema } from './componentes/Tema'
import { CardEvento } from './componentes/CardEvento'
import { useState } from 'react' //uma função super fodona do react

function App() {

  const temas = [
    {
      id: 1,
      nome: 'front-end'
    },
    {
      id: 2,
      nome: 'back-end'
    },
    {
      id: 3,
      nome: 'devops'
    },
    {
      id: 4,
      nome: 'inteligência artificial'
    },
    {
      id: 5,
      nome: 'datascience'
    },
    {
      id: 6,
      nome: 'cloud'
    }
    
  ]

  const [eventos, setEventos] = useState([
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      tema: temas[0],
      data: new Date(),
      titulo: 'Mulheres no Front-end',
    },
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_2.png',
      tema: temas[1],
      data: new Date(),
      titulo: 'Back-end na prática',
    }
  ])
  
  function adicionarEvento (evento){
    // eventos.push(evento)
    // console.log('Evento adicionado', eventos)
    setEventos([...eventos, evento])
  }
  // rendenizacao condicional usanndo &&
  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner />
      <FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento}/>
      <section className="container">
        {temas.map(function (tema){
          if (!eventos.some(function(evento){
            return evento.tema.id == tema.id
          })) {
            return null
          }
          
          return (
          <section key={tema.id}>
            <Tema temas={tema}/>
            <div className="eventos">
              {eventos
              .filter(function (evento){
                return evento.tema.id == tema.id
              })
              .map(function (evento, index){
                return <CardEvento key={index} evento={evento}/>
              })}
            </div>

          </section>
          )
        })}
      </section>

    </main>
  )
}

export default App