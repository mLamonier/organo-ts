import "./ListaSuspensa.css";

interface ListaSuspensaProps {
    aoAlterado: (valor: string) => void
    label: string
    obrigatorio: boolean
    valor: string
    // aqui os "itens" é uma lista, mas como sabemos que é somente dos nomes dos itens, ou seja, uma lista de strings
    // não tem necessidade de criar uma interface global, até porque ela não está inteira, está só com os nomes
    itens: string[]
}

const ListaSuspensa = (props: ListaSuspensaProps) => {
  return (
    <div className="lista-suspensa">
      <label>{props.label}</label>
      <select
        onChange={(evento) => props.aoAlterado(evento.target.value)}
        required={props.obrigatorio}
        value={props.valor}>
        <option value=""></option>
        {props.itens.map((item) => {
          return <option key={item}>{item}</option>;
        })}
      </select>
    </div>
  );
};

export default ListaSuspensa;
