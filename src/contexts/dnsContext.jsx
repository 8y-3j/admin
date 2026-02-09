"use client";

import { createContext, useContext, useState } from "react";
import { domainService } from "@/services/domain.service";

const initialState = [];

const dnsContextDefaultValue = {
  domains: initialState,
  setDomains: () => {},
  loadDomains: () => {},
};

const DnsContext = createContext(dnsContextDefaultValue);

export const useDnsContext = () => useContext(DnsContext);

export const DnsProvider = (props) => {
  const [domains, setDomains] = useState([]);
  const loadDomains = () => {
    return domainService.getActiveDomains().then((res) => setDomains(res.data));
  };
  return (
    <DnsContext.Provider value={{ domains, setDomains, loadDomains }}>
      {props.children}
    </DnsContext.Provider>
  );
};
