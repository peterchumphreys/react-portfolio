import "./Filters.css";
import { filters } from "../../helpers/data";
import { FaTimes } from "react-icons/fa";

interface Props
{
  handleFilter: Function,
  activeFilters: string[]
}

const Filters = ({handleFilter, activeFilters} : Props) => {
  return (
    <div className="filter-list">
      {
        filters.map((filter) => {
          const isActive = (activeFilters.includes(filter))
          return (
            <button
              className={`btn btn-filter ${isActive ? "active" : ""}`}
              onClick={() => handleFilter(filter)}
              key={`filter-${filter}`}
            >
              {filter}
              {isActive && <FaTimes/>}
            </button>
            )
        })
      }
    </div>     
  )
}

export default Filters