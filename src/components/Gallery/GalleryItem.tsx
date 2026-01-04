import { motion, AnimatePresence } from "framer-motion";
import DisplayModal from "../DisplayModal/DisplayModal";
import { useEffect, useState } from "react";
import { Link } from "react-router";

interface Props
{
  item: any
  isActive: Boolean
}

const GalleryItem = ({item, isActive} : Props) => {
  const [showModal, setShowModal] = useState(false);
  const toggleShow = () => setShowModal(!showModal);

  return (
    <>
    <DisplayModal
      item={item}
      show={showModal}
      toggleShow={toggleShow}
    />
    <motion.div
      className={`gallery-item`}
      key={item.id}
      animate={{
        opacity:1
      }}
      initial={{
        opacity:0
      }}
      exit={{
        opacity:0
      }}
      layout
      // initial={{
      //   scale:0
      // }}
      // animate={{
      //   scale:1,
      //   transition: {
      //     type:'spring'
      //   }
      // }}
    >
      <Link
        to={`/projects/${item.id}`}
        className="modal-trigger"
      >
        <img src={item.thumbnail.url} alt={item.thumbnail.altText} />
        <div className="overlay-text-container">
          <h3>{item.title}</h3>
        </div>
      </Link>
    </motion.div>
    </>
  )
}

export default GalleryItem