import { IColaborador } from "../../compartilhado/interfaces/IColaborador";
import Colaborador from "../Colaborador";
import "./Time.css";

interface TimeProps {
  corPrimaria: string
  corSecundaria: string
  nome: string
  colaboradores: IColaborador[]
  // assim daria certo se colaboradores fosse usado somente dentro do componente Time, mas como não é, é melhor criar a interface de forma global
  // colaboradores: { nome: string, cargo: string, imagem: string } []
}

const Time = (props: TimeProps) => {
  const css = { backgroundColor: props.corSecundaria };

  return props.colaboradores.length > 0 ? (
    <section className="time" style={css}>
      <h3 style={{ borderColor: props.corPrimaria }}>{props.nome}</h3>
      <div className="colaboradores">
        {props.colaboradores.map((colaborador) => (
          <Colaborador
            corDeFundo={props.corPrimaria}
            key={colaborador.nome}
            nome={colaborador.nome}
            cargo={colaborador.cargo}
            imagem={colaborador.imagem}
            data={colaborador.data}
          />
        ))}
      </div>
    </section>
  ) : (
    <></>
  );
};

export default Time;
