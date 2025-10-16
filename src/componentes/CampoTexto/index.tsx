import "./CampoTexto.css";

// para tipar funções, precisamos indicar qual o tipo dos parâmetros e o que ela retorna, se não retorna, é void
interface CampoTextoProps {
  aoAlterado: (valor: string) => void;
  placeholder: string;
  label: string;
  valor: string;
  obrigatorio?: boolean;
  // aqui estamos dizendo que podemos receber todas essas strings, mas EXATAMENTE essas, nenhuma outra string
  tipo?: 'text' | 'password' | 'date' | 'email' | 'number'
}

const CampoTexto = ({
  aoAlterado,
  label,
  placeholder,
  valor,
  obrigatorio = false,
  tipo = 'text'
}: CampoTextoProps) => {
  const placeholderModificada = `${placeholder}...`;

  // para tipar eventos deve saber exatamente que tipo é, para isso usa-se:
  // evento => funcao, ai coloca o mouse em cima da palavra evento, que vai aparecer qual evento é aquele
  const aoDigitado = (evento: React.ChangeEvent<HTMLInputElement>) => {
    aoAlterado(evento.target.value);
  };

  return (
    <div className="campo-texto">
      <label>{label}</label>
      <input
        value={valor}
        onChange={aoDigitado}
        required={obrigatorio}
        placeholder={placeholderModificada}
        type={tipo}
      />
    </div>
  );
};

export default CampoTexto;
