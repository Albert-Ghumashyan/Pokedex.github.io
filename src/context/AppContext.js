import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
    const [searchInputVal, setSearchInputVal] = useState("");
    const [filterTypesVal, setFilterTypesVal] = useState("");
    const [sortTypesVal, setSortTypesVal] = useState("");
    const [pageSelectVal, setPageSelectVal] = useState(20);

    const handleInputValueChangeSearch = (value) => {
        setSearchInputVal(value);
    };

    const handleInputValueChangeFilterTypes = (value) => {
        setFilterTypesVal(value)
    }

    const handleInputValueChangeSort = (value) => {
        setSortTypesVal(value)
    }

    const pageSelecthandleChange = (value) => {
        setPageSelectVal(value)
    }



    return (
        <AppContext.Provider
         value={{ 
                  searchInputVal, 
                  handleInputValueChangeSearch, 
                  
                  filterTypesVal,
                  handleInputValueChangeFilterTypes,

                  sortTypesVal,
                  handleInputValueChangeSort,
                  
                  pageSelectVal, 
                  pageSelecthandleChange,
                }}>
            {children}
        </AppContext.Provider>
    );
};
