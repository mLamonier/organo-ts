import { ReactElement } from 'react'
import "./Botao.css";

import React from "react";

// aqui estamos "tipando" a interface BotaoProps como um ReactElement
interface BotaoProps {
  // o sinal de |, significa "OU", ou seja, pode ser 2 tipos que ele aceita
  children: ReactElement | string;
}

const Botao = (props: BotaoProps) => {
  return <button className="botao">{props.children}</button>;
};

export default Botao;
