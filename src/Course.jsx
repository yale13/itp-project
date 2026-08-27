function course({title,des,image,price,soldOut}) {
  return (
    <div>
        <div className={`card ${soldOut}`}>
          <img src={image} alt="" className={soldOut ? "soldOut" : ""}/>
          <div className="title">
            <h2>{title}</h2>
            <p>{des}</p>
            <p>{price}$</p>
            <span>{soldOut ? "Out of Stock" : "In Stock"}</span>
          </div>
        </div>
    </div>
  )
}

export default course