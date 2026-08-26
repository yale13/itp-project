function course({title,des,image,price}) {
  return (
    <div>
        <div className="card">
          <img src={image} alt="" />
          <div className="title">
            <h2>{title}</h2>
            <p>{des}</p>
            <p>{price}$</p>
          </div>
        </div>
    </div>
  )
}

export default course