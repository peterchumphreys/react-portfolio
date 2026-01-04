import { useState } from 'react';
import GalleryItem from './GalleryItem';
import Filters from '../Filters/Filters';
import "./Gallery.css"
import { AnimatePresence } from 'framer-motion';

interface Props
{
  items: any,
}

const Gallery = ({ items }: Props) => {
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  
  const handleFilter = (filter:string) => {
    if (activeFilters.find((f: string) => f === filter)) {
       setActiveFilters(activeFilters.filter((f: string) => f !== filter))
    } else {
      setActiveFilters([
        ...activeFilters,
        filter
      ])
    }
  }
  const isItemActive = (tags: string[]) => {
    if (!activeFilters.length) {
      return true;
    }
    return (activeFilters.filter((f: string ) => tags.includes(f)).length > 0)
  }

  return (
    <>
      <Filters
        handleFilter={handleFilter}
        activeFilters={activeFilters}
      />
      <div className='gallery'>
        <AnimatePresence>
        {
          items
          .filter((item: any) => isItemActive(item.tags))
          .map((item: any) => (
            <GalleryItem
              key={item.id}
              item={item}
              isActive={ isItemActive(item.tags) }
            />))
        }
        </AnimatePresence>
      </div>
    </>

  )
}

export default Gallery