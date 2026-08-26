function Footer() {
  const openHour = 7
  const closeHour = 20
  const hour = new Date().getHours()
  const isOpen = hour>openHour && hour<closeHour
  console.log(isOpen)
  return (
    <div>

      {
        isOpen ? <p>Open</p> : <p>Our store open from {openHour}:00 till {closeHour}:00</p>
      }

    </div>
  )
}

export default Footer