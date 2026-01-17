import React, { useEffect, useState } from "react"
import { useAppContext } from "../../context/AppContext"
import "../../style/listControlsStyle/listControls.scss"
import "../../style/main.scss"


export default function PokemonListControls(){
    const [valInp, setValInp] = useState("")
    const {handleInputValueChangeSearch, handleInputValueChangeFilterTypes, handleInputValueChangeSort, pageSelecthandleChange} = useAppContext()
    const types = ['fighting', 'poison', 'rock', 'ghost', 'fire', 'grass', 'psychic', 'dragon', 'fairy',
                   'normal', 'flying', 'ground', 'bug', 'steel', 'water', 'electric', 'ice', 'dark', 'shadow'
                  ];
 const [isFilterTypesOpen, setFilterTypesOpen] = useState(false)
 const [isLowestTypesOpen, setIsLowestTypesOpen] = useState(false)



    const searchInputChange = () => {
        handleInputValueChangeSearch(valInp)
    }

    const filterTypesInputChange = (val) => {
        handleInputValueChangeFilterTypes(val)
    } 

    const sortInputChange = (val) => {
        handleInputValueChangeSort(val)
    }

    const pageSelectChange = (e) => {
        pageSelecthandleChange(e)
    }

    return (
        <div className="header">
           <h1 className="header-title">Pokedex</h1>
           <div className="header-property">
                <div className="header-property-left">
                     <div className="search-block">
                          <input type="text" placeholder="Search by name" onChange={(e) => setValInp(e.target.value)}/>
                          <button onClick={searchInputChange}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" className="SearchIcon_svg__Searchbox_container__search_icon__czJVC"><path d="m23.111 20.058-4.977-4.977a9.767 9.767 0 0 0 1.523-5.251c0-5.42-4.409-9.83-9.829-9.83C4.408 0 0 4.41 0 9.83s4.408 9.83 9.829 9.83a9.764 9.764 0 0 0 5.022-1.383l5.021 5.021c2.144 2.141 5.384-1.096 3.239-3.24zM3.047 9.83c0-3.739 3.043-6.782 6.782-6.782s6.782 3.042 6.782 6.782-3.043 6.782-6.782 6.782-6.782-3.043-6.782-6.782zm2.01-1.764c1.984-4.599 8.664-4.066 9.922.749a7.002 7.002 0 0 0-9.922-.749z"></path></svg>
                          </button>
                     </div>   
                     <div className={`filter-types filter-frame width1  ${isFilterTypesOpen ? 'open' : ''}` } onClick={() => setFilterTypesOpen(!isFilterTypesOpen)}>
                         <select 
                            onChange={(e) =>filterTypesInputChange(e.target.value)} 
                           >
                                <option value="All types">All Types</option>
                                {types.map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                        </select>
                     </div>
                     <div className={`filter-number filter-frame ${isLowestTypesOpen ? 'open1' : ''}`} onClick={() => setIsLowestTypesOpen(!isLowestTypesOpen)}>
                            <select name="filterTypes" className="page-show-dropdown-block-content" onChange={(e) => sortInputChange(e.target.value)}>
                                 <option value="Lowest to highest number" className="item">
                                     Lowest to Highest number
                                  </option>
                                  <option value="Highest to Lowest number" className="item">
                                     Highest to Lowest number
                                  </option>
                                  <option value="A-Z" className="item">
                                     A-Z
                                  </option>
                                  <option value="Z-A" className="item">
                                     Z-A
                                  </option>
                            </select>
                       
                     </div>
                </div>
                <div className="header-property-right">
                       <div className="page-show-dropdown-block filter-frame">
                            <div className="page-show-dropdown-block-content">
                                    <div className="page-show-dropdown-block-content-text">
                                       <p>Show per page:</p>
                                    </div>
                                    <select name="filterTypes" className="page-show-dropdown-block-content" onChange={(e) => pageSelectChange(e.target.value)}>
                                        <option value="20" className="item">
                                            20
                                        </option>
                                        <option value="10" className="item">
                                            10
                                        </option>
                                        <option value="20" className="item">
                                            20
                                        </option>
                                        <option value="50" className="item">
                                            50
                                        </option>
                                    </select>
                            </div>
                       </div>
                </div>
           </div>
        </div>

    )
}