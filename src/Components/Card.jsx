const Card = (props) => {
    console.log(props.company);
    
  return (
    <div className='card' >
       <div className="top">
        <img src={props.logo} alt="" />
        <button>Save <i className="ri-bookmark-line"></i></button>
       </div>
       <div className="center">
        <div className="head">
            <h3>{props.company}</h3>
            <p>{props.date}</p>
        </div>
        <h3>{props.post}</h3>
        <div className="tag">
            <p>{props.tag1}</p>
            <p>{props.tag2}</p>
        </div>
       </div>
       <div className="bottom">
         <div className="left">
            <h3>{props.pay}</h3>
            <p>{props.location}</p>
         </div>
         <button>Apply Now</button>
       </div>
    </div>
  )
}

export default Card