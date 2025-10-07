import React from 'react'
import { Carousel,Card,Button } from 'react-bootstrap'
import Img1 from '../../assets/Images/ee.webp'
import Img2 from '../../assets/Images/ff.jpg'
import Img3 from '../../assets/Images/bb.jpg'
import Img4 from '../../assets/Images/uu.jpg'
import Img5 from '../../assets/Images/jj.jpg'
import { Link } from 'react-router-dom'


export default function Home() {
  return (
    <>
    <div className='Home'>
      <h1>Welcome To Travel.</h1>
      <p>Travel with us around the world and get to know the most famous countries</p>
    </div>
        <div className="container mt-5">
      <h2 className="text-center mb-4"></h2>

      <Carousel>
        {/* Slide 1 */}
        <Carousel.Item>
          <div className="d-flex justify-content-center gap-3">
            <Card style={{ width: "18rem" }}>
              <Card.Img variant="top" src={Img1} />
              <Card.Body>
                <Card.Title style={{ fontSize: "22px", fontWeight: "bold", color: "#1a79d8ff" }}>Egypt</Card.Title>
                <Card.Text>Travel with us to discover amazing places in <span style={{ color: "red", fontWeight: "bold" }}> Egypt</span> .</Card.Text>
                 <Link to="/Egypt" className="btn btn-primary">Visit Egypt</Link>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Img variant="top" src={Img3} style={{ width: "288px", height: "211px"}} />
              <Card.Body>
                <Card.Title style={{ fontSize: "22px", fontWeight: "bold", color: "#1a79d8ff" }}>Brazil</Card.Title>
                <Card.Text>Travel with us to discover amazing places in <span style={{ color: "red", fontWeight: "bold" }}> Brazil</span>.</Card.Text>
                <Link to="/Brazil" className="btn btn-primary">Visit Brazil</Link>
              </Card.Body>
            </Card>
          </div>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <div className="d-flex justify-content-center gap-3">
            <Card style={{ width: "18rem" }}>
              <Card.Img variant="top" src={Img4} />
              <Card.Body>
                <Card.Title style={{ fontSize: "22px", fontWeight: "bold", color: "#1a79d8ff" }}>Usa</Card.Title>
                <Card.Text>Travel with us to discover amazing places in <span style={{ color: "red", fontWeight: "bold" }}> USA</span>.</Card.Text>
                 <Link to="/USA" className="btn btn-primary">Visit USA</Link>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Img variant="top" src={Img5} />
              <Card.Body>
                <Card.Title style={{ fontSize: "22px", fontWeight: "bold", color: "#1a79d8ff" }}>Japan</Card.Title>
                <Card.Text>Travel with us to discover amazing places in <span style={{ color: "red", fontWeight: "bold" }}> Japan</span> .</Card.Text>
                 <Link to="/Japan" className="btn btn-primary">Visit Japan</Link>
              </Card.Body>
            </Card>
          </div>
        </Carousel.Item>
        {/* Slide 3 */}
         <Carousel.Item>
          <div className="d-flex justify-content-center gap-3">
            <Card style={{ width: "18rem" }}>
              <Card.Img variant="top" src={Img2} />
              <Card.Body>
                <Card.Title style={{ fontSize: "22px", fontWeight: "bold", color: "#1a79d8ff" }}>France</Card.Title>
                <Card.Text>Travel with us to discover amazing places in <span style={{ color: "red", fontWeight: "bold" }}> France</span> .</Card.Text>
                 <Link to="/France" className="btn btn-primary">Visit France</Link>
              </Card.Body>
            </Card>

           
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
    </>

    
          



  
  )
}
