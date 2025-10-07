import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import IMG from '../../assets/Images/temple.jpg'
import IMG9 from '../../assets/Images/aswan.jpg'
import IMG12 from '../../assets/Images/luxor.jpg'
import IMG13 from '../../assets/Images/red sea.jpg'
import IMG15 from '../../assets/Images/koshry1.jpg'
import IMG16 from '../../assets/Images/mlokhia1.webp'
import IMG17 from '../../assets/Images/fool.jpeg'
import VIDEO from '../../assets/videos/Egypt Tourism.mp4'


export default function Egypt() {
 
  return (
    <>
    <div className='Egypt'>
      <h1>Egypt</h1>
      <p>Egypt, the country of civilization and pyramids</p>
    </div>

    <div className='Egypt-m'>
      {/* Hero Section */}
      <div
        className="hero-section text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh"
        }}
      >
        <h1 className="fw-bold display-3 bg-dark bg-opacity-50 p-3 rounded">Discover Egypt </h1>
      </div>
       {/* Video Section */}
      <Container className="my-5 text-center">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="mb-4">Explore Egypt</h2>
        <p className="lead">The land of civilization and pyramids</p>
        <div className="ratio ratio-16x9">
        <video 
        muted
        autoPlay
        loop
        width="100%" 
        height="auto" 
        controls 
        className="rounded shadow"
      >
        <source src={VIDEO} type="video/mp4" />
        </video>
        </div>
      </Container>
       {/* Famous Places */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Famous Places</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG12} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Luxor</Card.Title>
                <Card.Text>
                  Known as the world’s greatest museums.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=luxor&client=opera&sca_esv=40be311636f2e89e&sxsrf=AE3TifOEvFqZFGuG_o8gvAKKQUzvYT2jiw%3A1759406626805&ei=ImreaP_3MMGjkdUPma_NcA&ved=0ahUKEwj_kIa4vIWQAxXBUaQEHZlXEw4Q4dUDCBA&uact=5&oq=luxor&gs_lp=Egxnd3Mtd2l6LXNlcnAiBWx1eG9yMgoQABiABBiKBRhDMgoQABiABBiKBRhDMgoQABiABBiKBRhDMhAQABiABBiKBRhDGLEDGIMBMgoQABiABBiKBRhDMgoQABiABBiKBRhDMgoQABiABBiKBRhDMgoQABiABBgUGIcCMgUQABiABDIREC4YgAQYxwEYrwEYmAUYngVIrk5Q5QVYzUlwBHgBkAEDmAHfAaABqBGqAQYwLjExLjK4AQPIAQD4AQGYAgygAo8MqAISwgIKEAAYRxjWBBiwA8ICDRAuGIAEGIoFGEMYsAPCAg0QABiABBiKBRhDGLADwgIOEAAY5AIY1gQYsAPYAQHCAhMQLhiABBiKBRhDGMgDGLAD2AEBwgIEECMYJ8ICChAuGEMYgAQYigXCAgoQLhiABBiKBRhDwgILEC4YgAQYxwEY0QPCAggQABiABBjLAcICBxAjGOoCGCfCAg0QIxjJAhjwBRjqAhgnwgINECMY8AUYyQIY6gIYJ8ICFhAuGIAEGIoFGEMYyAMY6gIYtALYAQHCAhwQLhiABBiKBRhDGMcBGK8BGMgDGOoCGLQC2AEBwgIKECMYyQIY8AUYJ8ICCxAuGIAEGIoFGJECwgILEAAYgAQYsQMYgwHCAhEQLhiABBixAxiDARjHARjRA8ICCBAuGLEDGIAEwgIIEC4YgAQYsQPCAg4QLhiABBixAxjHARjRA8ICChAjGPAFGMkCGCfCAg0QABiABBiKBRhDGLEDwgILEC4YgAQYsQMYgwHCAggQABiABBixA8ICCxAuGK8BGMcBGIAEwgIFEC4YgATCAgcQABiABBgKwgIHEC4YgAQYCsICDRAuGIAEGIoFGEMYsQPCAhAQLhiABBiKBRhDGMcBGNEDwgILEC4YgAQYxwEYrwGYAwuIBgGQBhO6BgYIARABGAmSBwU0LjUuM6AHkr8BsgcFMC41LjO4B-0LwgcGMi0xMC4yyAdP&sclient=gws-wiz-serp" 
  target="_blank">Learn More about Luxor</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG9} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Aswan</Card.Title>
                <Card.Text>
                  Beautiful Nile views and Nubian culture.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=Aswan+Egypt" 
  target="_blank">Learn More about Aswan</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG13} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Red Sea</Card.Title>
                <Card.Text>
                  Crystal clear waters and world-class diving.
                </Card.Text>
                <Button variant="primary" as="a" href=" https://www.google.com/search?q=red+sea&client=opera&hs=1Uh&sca_esv=40be311636f2e89e&sxsrf=AE3TifOhVKQnWsRSmXjHkX4cp43vu-XPEQ%3A1759406383901&ei=L2neaPHnNtWE7M8Pl5vuiAg&ved=0ahUKEwixu5zEu4WQAxVVAvsDHZeNG4EQ4dUDCBA&uact=5&oq=red+sea&gs_lp=Egxnd3Mtd2l6LXNlcnAiB3JlZCBzZWEyDRAuGIAEGIoFGEMYsQMyEBAuGIAEGIoFGEMYxwEY0QMyChAuGEMYgAQYigUyCxAuGIAEGMcBGNEDMgUQABiABDIIEAAYgAQYywEyCxAuGIAEGMcBGK8BMgUQABiABDIFEAAYgAQyDhAuGIAEGMsBGMcBGK8BMhwQLhiABBiKBRhDGLEDGJcFGNwEGN4EGOAE2AEBSLVNUPQIWLhIcAJ4AZABAJgB1gGgAbsRqgEGMC4xNC4xuAEDyAEA-AEBmAINoAKsDqgCEMICBxAjGLADGCfCAgoQABhHGNYEGLADwgIEECMYJ8ICCxAAGIAEGLEDGIMBwgILEAAYgAQYigUYkgPCAg4QABiABBiKBRixAxiDAcICDRAAGIAEGIoFGEMYsQPCAggQABiABBixA8ICChAjGMkCGPAFGCfCAgoQABiABBiKBRhDwgIHECMY6gIYJ8ICDRAjGMkCGPAFGOoCGCfCAg0QIxjwBRjJAhjqAhgnwgITEAAYgAQYigUYQxjqAhi0AtgBAcICEBAAGAMYjwEY6gIYtALYAQHCAgsQLhiABBiKBRiRAsICCBAuGIAEGLEDwgIREC4YgAQYsQMYgwEYxwEY0QPCAgoQIxjwBRjJAhgnwgIWEC4YgAQYigUYQxixAxiDARjHARjRA8ICChAuGIAEGBQYhwLCAgoQLhiABBiKBRhDwgIlEC4YgAQYigUYQxixAxiDARjHARjRAxiXBRjcBBjeBBjgBNgBAcICEBAuGIAEGIoFGEMYsQMYgwHCAhYQLhiABBiKBRhDGLEDGMcBGNEDGNQCwgINEC4YgAQYFBiHAhixA8ICHxAuGIAEGIoFGEMYsQMYgwEYlwUY3AQY3gQY4ATYAQGYAwqIBgGQBgi6BgYIARABGAGSBwYyLjEwLjGgB4TCAbIHBjAuMTAuMbgHmA7CBwYyLTEwLjPIB2A&sclient=gws-wiz-serp">Learn More about Red Sea</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      
      {/* Egyptian Food */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Egyptian Food</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG17} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Fool&Taamya</Card.Title>
                <Card.Text>
                  Great Egyptian breakfast , considered a national dish.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
           <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG15} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Koshari</Card.Title>
                <Card.Text>
                  A mix of rice, pasta, lentils, and fried onions. Egypt’s
                  national dish.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG16} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Molokhia</Card.Title>
                <Card.Text>
                  A green soup made from jute leaves, often served with chicken
                  or rabbit.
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
