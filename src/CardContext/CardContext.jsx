import React, { createContext, useState } from 'react';
export const CardDataContext = createContext();
const CardContext = ({ children }) => {
  const [toyId, setToyId] = useState([]);
  const cardValue = {
    toyId,
    setToyId,
  };
  return <CardDataContext value={cardValue}>{children}</CardDataContext>;
};

export default CardContext;
