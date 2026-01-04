import { image } from "../../types"

type Props = {
  title: string
  icon: image,
  toggleShow: () => void
}
const DisplayModalHeader = ({title, icon, toggleShow}: Props) => {
  return (
    <div className="modal-header">
        <div className="modal-info">
            <h3 className="hidden"><img className="img-fluid icon" src={icon.url} alt={icon?.altText} />&nbsp;&nbsp;<span>{ title }</span></h3>
        </div>
        <button
          className="btn-close-modal btn-transparent"
          onClick={toggleShow}
        >X</button>
    </div>
  )
}

export default DisplayModalHeader