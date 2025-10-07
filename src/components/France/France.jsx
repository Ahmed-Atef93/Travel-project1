import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import IMG40 from '../../assets/Images/pari 1.jpg'
import IMG41 from '../../assets/Images/pari 2.jpg'
import IMG42 from '../../assets/Images/lyon.jpg'
import IMG43 from '../../assets/Images/nice.jpg'
import IMG44 from '../../assets/Images/cros.jpg'
import IMG45 from '../../assets/Images/rot.jpg'
import IMG46 from '../../assets/Images/crep.jpg'
import VIDEO6 from '../../assets/videos/france.mp4'

export default function France() {
  return (
    <>
    <div className='France'>
      <h1>France</h1>
      <p>France, the country of art and romance</p>
    </div>
    <div className='Frane-m'>
      {/* Hero Section */}
      <div
        className="hero-section text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${IMG40})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh"
        }}
      >
        <h1 className="fw-bold display-3 bg-dark bg-opacity-50 p-3 rounded">Discover France </h1>
      </div>
       {/* Video Section */}
      <Container className="my-5 text-center">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="mb-4">Explore France</h2>
        <p className="lead">Home of elegance, art, and love.</p>
        <div className="ratio ratio-16x9">
        <video 
          style={{boxShadow: " rgba(0, 0, 0, 0.8)",}}
        muted
        autoPlay
        loop
        width="100%" 
        height="auto" 
        controls 
        className="rounded shadow"
      >
        <source src={VIDEO6} type="video/mp4" />
        </video>
        </div>
      </Container>
       {/* Famous Places */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Famous Places</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG41} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Paris</Card.Title>
                <Card.Text>
                  The city of love and lights, home to the Eiffel Tower and world-famous art and cuisine.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?client=opera&q=paris&sourceid=opera&ie=UTF-8&oe=UTF-8" 
  target="_blank">Learn More about Paris</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG42} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Lyon</Card.Title>
                <Card.Text>
                  Known for its delicious food, charming old town, and rich history as France’s culinary.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=lyon&client=opera&hs=ikC&sca_esv=cbc34f4c87f9b8c6&sxsrf=AE3TifPaHrJFtAdMep2ma6ygRs5FbcRAzg%3A1759685393155&ei=EaviaK2MCaOK7M8PoISc6AE&ved=0ahUKEwjt2Jn2yo2QAxUjBfsDHSACBx0Q4dUDCBA&uact=5&oq=lyon&gs_lp=Egxnd3Mtd2l6LXNlcnAiBGx5b24yChAuGEMYgAQYigUyChAAGIAEGIoFGEMyChAAGIAEGIoFGEMyChAAGIAEGIoFGEMyCxAuGIAEGLEDGIMBMgQQABgDMgQQABgDMgUQABiABDILEC4YgAQYxwEYrwEyBRAAGIAEMhkQLhhDGIAEGIoFGJcFGNwEGN4EGOAE2AEBSK0hUIAKWNcXcAF4AZABAJgB8AGgAe0FqgEFMC4yLjK4AQPIAQD4AQGYAgWgAsoGqAIOwgIHECMY6gIYJ8ICDRAjGMkCGPAFGOoCGCfCAgcQLhjqAhgnwgITEAAYgAQYigUYQxjqAhi0AtgBAcICFhAuGIAEGIoFGEMYyAMY6gIYtALYAQHCAhwQLhiABBiKBRhDGMcBGK8BGMgDGOoCGLQC2AEBwgIEEC4YJ8ICBBAjGCfCAgoQIxjJAhjwBRgnwgIKEC4YgAQYigUYQ8ICCxAuGIMBGLEDGIAEwgIREC4YgAQYsQMYgwEYxwEY0QPCAg4QABiABBiKBRixAxiDAcICCxAAGIAEGLEDGIMBwgIFEC4YgATCAg4QLhiABBixAxjHARjRA8ICERAuGJcFGNwEGN4EGOAE2AEBwgIQEC4YgAQYigUYQxjHARivAcICCBAAGIAEGLEDwgIZEC4YgAQYigUYQxiXBRjcBBjeBBjgBNgBAZgDHboGBggBEAEYAZIHBTEuMi4yoAfTL7IHBTAuMi4yuAetBsIHBTMtMy4yyAdP&sclient=gws-wiz-serp" 
  target="_blank">Learn More about Lyon</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG43} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Nice</Card.Title>
                <Card.Text>
                  A beautiful coastal city on the French Riviera, famous for its beaches and Mediterranean.
                </Card.Text>
                <Button variant="primary" as="a" href="https://www.google.com/search?q=nice&client=opera&hs=XlC&sca_esv=cbc34f4c87f9b8c6&sxsrf=AE3TifNhzLr_ISnNVS9jft2GAvHsvY3XuA%3A1759685444909&ei=RKviaKqRN4WTkdUPt9nvoQE&ved=0ahUKEwiqw_COy42QAxWFSaQEHbfsOxQQ4dUDCBA&uact=5&oq=nice&gs_lp=Egxnd3Mtd2l6LXNlcnAiBG5pY2UyDRAuGIAEGIoFGEMYsQMyChAuGIAEGIoFGEMyChAAGIAEGIoFGEMyChAAGIAEGIoFGEMyCxAAGIAEGIoFGJIDMgoQABiABBiKBRhDMg0QABiABBiKBRhDGMkDMgoQABiABBiKBRhDMg4QLhiABBixAxjHARjRAzILEC4YrwEYxwEYgAQyHBAuGIAEGIoFGEMYsQMYlwUY3AQY3gQY4ATYAQFIjxpQ6Q5Y7hVwAXgBkAEAmAH8AaAB4wWqAQUwLjMuMbgBA8gBAPgBAZgCBaACvgaoAhHCAgcQIxjqAhgnwgINECMYyQIY8AUY6gIYJ8ICBxAuGOoCGCfCAhMQLhhDGIAEGIoFGOoCGLQC2AEBwgITEAAYgAQYigUYQxjqAhi0AtgBAcICEBAAGAMYjwEY6gIYtALYAQHCAgQQIxgnwgIKECMY8AUYyQIYJ8ICCxAuGIAEGLEDGIMBwgIFEC4YgATCAgsQABiABBixAxiDAcICEBAuGIAEGIoFGEMYsQMYgwHCAhMQLhiABBiKBRhDGLEDGMcBGNEDwgIOEC4YgAQYigUYsQMYgwHCAggQLhiABBixA5gDFboGBggBEAEYAZIHBTEuMi4yoAe3b7IHBTAuMi4yuAepBsIHAzMtNcgHTQ&sclient=gws-wiz-serp">Learn More about Nice</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      
      {/* France Food */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">French Food</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG44} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Croissant</Card.Title>
                <Card.Text>
                  A buttery, flaky pastry that’s a breakfast staple across France.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
           <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG45} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Ratatouille</Card.Title>
                <Card.Text>
                  A colorful vegetable stew from Provence, full of Mediterranean flavors.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG46} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Crêpes</Card.Title>
                <Card.Text>
                  Thin pancakes served sweet or savory — one of France’s most beloved dishes.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>





    </div>




    </>
  )
}
