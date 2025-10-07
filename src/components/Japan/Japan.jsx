import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import IMG70 from '../../assets/Images/tokyo.jpg'
import IMG71 from '../../assets/Images/tokyo1.jpg'
import IMG72 from '../../assets/Images/Kyoto.jpg'
import IMG73 from '../../assets/Images/osaka.jpg'
import IMG74 from '../../assets/Images/sushi1.jpg'
import IMG75 from '../../assets/Images/remen.jpg'
import IMG76 from '../../assets/Images/temp.jpg'
import VIDEO9 from "../../assets/videos/japan.mp4"

 
export default function Japan() {
  return (
    <>
    <div className='Japan'>
      <h1>Japan</h1>
      <p>Japan is a country of technology and ancient culture.</p>
    </div>
     <div className='Japan-m'>
      {/* Hero Section */}
      <div
        className="hero-section text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${IMG70})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh"
        }}
      >
        <h1 className="fw-bold display-3 bg-dark bg-opacity-50 p-3 rounded">Discover Japan </h1>
      </div>
       {/* Video Section */}
      <Container className="my-5 text-center">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="mb-4">Explore Japan</h2>
        <p className="lead">Country of culture, innovation, and beauty.</p>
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
        <source src={VIDEO9} type="video/mp4" />
        </video>
        </div>
      </Container>
       {/* Famous Places */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Famous Places</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG71} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Tokyo</Card.Title>
                <Card.Text>
                  The bustling capital of Japan, blending modern skyscrapers, neon lights, and ancient.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=tokyo&client=opera&sca_esv=cbc34f4c87f9b8c6&sxsrf=AE3TifNYQY1ywsA6l0zuTfNhQDuNUxP7Ew%3A1759688551879&ei=Z7fiaLu0NezqkdUPwdiS0Ao&gs_ssp=eJzj4tDP1TcwT0nLNmD0Yi3Jz67MBwArOgUw&oq=tok&gs_lp=Egxnd3Mtd2l6LXNlcnAiA3RvayoCCAEyChAjGPAFGMkCGCcyDRAuGIAEGIoFGEMYsQMyCxAuGIAEGLEDGNQCMgsQABiABBixAxiDATIIEC4YgAQYsQMyBRAAGIAEMgsQLhiABBixAxjUAjIOEC4YgAQYsQMYxwEY0QMyBRAAGIAEMgUQABiABDIcEC4YgAQYigUYQxixAxiXBRjcBBjeBBjgBNgBAUiVPlC3Blj5KXAEeAGQAQSYAeoBoAHHD6oBBjAuMTIuMbgBAcgBAPgBAZgCCqACyxioAhHCAgcQIxiwAxgnwgIKEAAYRxjWBBiwA8ICExAAGIAEGIoFGEMYsQMYgwEYyQPCAgsQABiABBiKBRiSA8ICBxAjGOoCGCfCAg0QIxjJAhjwBRjqAhgnwgIHEC4Y6gIYJ8ICExAAGIAEGIoFGEMY6gIYtALYAQHCAhAQLhgDGI8BGOoCGLQC2AEBwgIQEAAYAxiPARjqAhi0AtgBAcICBBAjGCfCAgoQABiABBiKBRhDwgILEAAYgAQYigUYsQPCAgsQLhiABBjHARjRA8ICBRAuGIAEwgIHEC4YgAQYCsICGhAuGIAEGMcBGNEDGJcFGNwEGN4EGOAE2AEBmAMSiAYBkAYIugYGCAEQARgBkgcJNC40LjEuOC0xoAe4f7IHBTAuNC4xuAejB8IHBTItMS45yAdu&sclient=gws-wiz-serp" 
  target="_blank">Learn More about Tokyo</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG72} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Kyoto</Card.Title>
                <Card.Text>
                  Known for its historic temples, traditional tea houses, and stunning cherry blossoms.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=kyoto+japan&client=opera&sca_esv=cbc34f4c87f9b8c6&sxsrf=AE3TifOKX5DwMMugRT-zIrwFQp6Rl6g1OA%3A1759690646045&ei=lr_iaM-5ArSekdUPvOO2WQ&gs_ssp=eJzj4tDP1TewTDGJN2D04s6uzC_JV8hKLEjMAwBNiQck&oq=koyto&gs_lp=Egxnd3Mtd2l6LXNlcnAiBWtveXRvKgIIADILEC4YkQIYgAQYigUyBxAAGIAEGAoyBxAAGIAEGAoyBxAAGIAEGAoyBxAAGIAEGAoyFhAuGIAEGAoYxwEYrwEYmAUYngUYmQUyBxAAGIAEGAoyBxAAGIAEGAoyFhAuGIAEGAoYxwEYrwEYmAUYngUYmQUyDRAuGIAEGAoYxwEYrwEyGhAuGJECGIAEGIoFGJcFGNwEGN4EGOAE2AEBSOJNUOoCWLI-cAN4AZABA5gB2QGgAa8OqgEFMC43LjO4AQHIAQD4AQGYAgugAvwXqAIPwgINECMY8AUYyQIYsAMYJ8ICChAAGEcY1gQYsAPCAg0QABiABBiKBRhDGLADwgIOEAAY5AIY1gQYsAPYAQHCAhMQLhiABBiKBRhDGMgDGLAD2AEBwgIEEC4YJ8ICChAjGMkCGPAFGCfCAgoQABiABBiKBRhDwgIQEC4YgAQYigUYQxjHARivAcICFhAuGIAEGBQYhwIYxwEYrwEYmAUYmQXCAhEQLhiXBRjcBBjeBBjgBNgBAcICBxAjGOoCGCfCAgcQLhjqAhgnwgINECMYyQIY8AUY6gIYJ8ICFhAuGIAEGIoFGEMYyAMY6gIYtALYAQHCAgQQIxgnwgIKEC4YgAQYigUYQ8ICCxAuGIAEGMcBGNEDwgILEAAYgAQYsQMYgwHCAgUQABiABMICBRAuGIAEwgIHEC4YChiABMICFhAuGAoYgAQYlwUY3AQY3gQY4ATYAQGYAxKIBgGQBhO6BgYIARABGAmSBwkzLjIuNS43LTGgB4alAbIHBTAuMi41uAe6C8IHBzItMS45LjHIB4QB&sclient=gws-wiz-serp" 
  target="_blank">Learn More about Kyoto</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG73} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Osaka</Card.Title>
                <Card.Text>
                  A vibrant city famous for street food, nightlife, and its friendly, energetic.
                </Card.Text>
                <Button variant="primary" as="a" href="https://www.google.com/search?q=osaka+japan&client=opera&sca_esv=cbc34f4c87f9b8c6&sxsrf=AE3TifOEkn3KWaTRY0RrArwOKTmQyMBOhg%3A1759690802841&ei=MsDiaLKEM_ns7M8Pnf3oyQM&gs_ssp=eJzj4tDP1TdIKawsN2D04s4vTsxOVMhKLEjMAwBWgQeS&oq=osaka+&gs_lp=Egxnd3Mtd2l6LXNlcnAiBm9zYWthICoCCAAyCxAuGJECGIAEGIoFMgUQLhiABDILEC4YgAQYxwEYrwEyBRAuGIAEMgUQLhiABDIFEAAYgAQyCxAuGIAEGMcBGK8BMgUQABiABDIFEAAYgAQyBRAAGIAEMhoQLhiRAhiABBiKBRiXBRjcBBjeBBjgBNgBAUjsG1DOB1jOB3ABeAGQAQCYAcUBoAHFAaoBAzAuMbgBAcgBAPgBAZgCA6AC3hHCAgoQABhHGNYEGLADwgINEAAYgAQYigUYQxiwA8ICDhAAGOQCGNYEGLAD2AEBwgITEC4YgAQYigUYQxjIAxiwA9gBAZgDAIgGAZAGEroGBggBEAEYCZIHCTEuMC4xLjctMaAHrxeyBwMyLTG4B9oBwgcFMi0xLjLIByU&sclient=gws-wiz-serp">Learn More about Osaka</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      
      {/* Japanese Food */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Japanese Food</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG74} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Sushi</Card.Title>
                <Card.Text>
                  Japan’s most iconic dish — vinegared rice topped with fresh fish or vegetables.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
           <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG75} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Ramen</Card.Title>
                <Card.Text>
                 A comforting noodle soup served with rich broth, sliced meat, and eggs .
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"200px"}} variant="top" src={IMG76} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Tempura</Card.Title>
                <Card.Text>
                  Lightly battered and deep-fried seafood or vegetables, crispy and delicious.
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
