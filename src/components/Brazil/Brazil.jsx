import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import IMG20 from '../../assets/Images/fady.jpg'
import IMG21 from '../../assets/Images/RR.jpg'
import IMG22 from '../../assets/Images/S P.jpg'
import IMG23 from '../../assets/Images/iii.jpg'
import IMG24 from '../../assets/Images/ptata.jpg'
import IMG25 from '../../assets/Images/cake.jpg'
import IMG26 from '../../assets/Images/tagn.jpg'
import VIDEO2 from '../../assets/videos/Brazil tourism.mp4'


export default function Brazil() {
  return (
    <>
    <div className='Brazil'>
      <h1>Brazil</h1>
      <p>Brazil, the land of samba and football</p>
    </div>
    
        <div className='Brazil-m'>
      {/* Hero Section */}
      <div
        className="hero-section text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${IMG20})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh"
        }}
      >
        <h1 className="fw-bold display-3 bg-dark bg-opacity-50 p-3 rounded">Discover Brazil </h1>
      </div>
       {/* Video Section */}
      <Container className="my-5 text-center">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="mb-4">Explore Brazil</h2>
        <p className="lead">Land of music, color, and passion.</p>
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
        <source src={VIDEO2} type="video/mp4" />
        </video>
        </div>
      </Container>
       {/* Famous Places */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Famous Places</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG21} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Rio de Janeiro</Card.Title>
                <Card.Text>
                  Rio de Janeiro is famous for its stunning beaches like Copacabana and Ipanema.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=rio+de+janeiro+brazil&client=opera&sca_esv=ba722af899ebaa25&sxsrf=AE3TifOsgaCWmpu47oU3l4bKmOfSo1gaQA%3A1759604638729&ei=nm_haMuRLLTt7_UPzbHS6QI&gs_ssp=eJzj4tDP1TcwS88tMmD0Ei3KzFdISVXISsxLzSzKV0gqSqzKzAEAq4MK-Q&oq=rio&gs_lp=Egxnd3Mtd2l6LXNlcnAiA3JpbyoCCAEyChAjGPAFGMkCGCcyCxAuGJECGIAEGIoFMhEQLhiABBiKBRiRAhjHARivATIQEC4YgAQYigUYQxixAxjUAjIQEC4YQxiDARixAxiABBiKBTIQEC4YgAQYigUYQxixAxjUAjILEAAYgAQYsQMYgwEyCxAAGIAEGLEDGIMBMgsQABiABBixAxiDATIIEC4YgAQYsQMyGhAuGJECGIAEGIoFGJcFGNwEGN4EGOAE2AEBSKs4UKwCWJEjcAJ4AJABA5gB9wGgAdEbqgEGMC4yMC4yuAEByAEA-AEBmAIIoAL5LqgCEMICCBAAGO8FGLADwgILEAAYgAQYogQYsAPCAgcQIxiuAhgnwgIFEAAY7wXCAgcQIxjqAhgnwgINECMY8AUYyQIY6gIYJ8ICFBAAGIAEGIoFGJECGOoCGLQC2AEBwgIEECMYJ8ICCxAuGIAEGIoFGJECwgINEAAYgAQYigUYQxixA8ICCxAuGIAEGLEDGIMBwgIREC4YgAQYsQMYgwEYxwEY0QPCAgQQABgDwgIKEAAYgAQYigUYQ8ICCxAuGIMBGLEDGIAEwgIIEAAYgAQYsQPCAgsQABiABBiKBRixA8ICBRAuGIAEmAMZiAYBkAYFugYGCAEQARgBkgcJMi4yLjIuOC0yoAe8pAKyBwUwLjIuMrgH7QbCBwcyLTQuMy4xyAdU&sclient=gws-wiz-serp" 
  target="_blank">Learn More about Rio de Janeiro </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG22} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>São Paulo</Card.Title>
                <Card.Text>
                  São Paulo is the largest city in Brazil — a vibrant cultural and economic hub.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=sao+paulo+brazil&client=opera&sca_esv=ba722af899ebaa25&sxsrf=AE3TifPikV25p_0eXJ7e8grWPO5U7_x6TQ%3A1759608994891&ei=ooDhaIz_NbeohbIPotyhuAI&gs_ssp=eJzj4tTP1TcwMipIyzVg9BIoTsxXKEgszclXSCpKrMrMAQCATQlp&oq=sau+p&gs_lp=Egxnd3Mtd2l6LXNlcnAiBXNhdSBwKgIIADILEC4YkQIYgAQYigUyCxAAGIAEGIoFGJECMgcQABiABBgKMgcQABiABBgKMgcQABiABBgKMgcQLhgKGIAEMg0QLhiABBgKGMcBGK8BMgcQABiABBgKMgcQABiABBgKMg0QLhiABBgKGMcBGK8BMhoQLhiRAhiABBiKBRiXBRjcBBjeBBjgBNgBAUitQlDaAljXM3ACeAGQAQCYAesBoAHJHaoBBjAuMjMuMbgBAcgBAPgBAZgCCqACwBaoAhPCAgoQABhHGNYEGLADwgINEAAYgAQYigUYQxiwA8ICDhAAGOQCGNYEGLAD2AEBwgITEC4YgAQYigUYQxjIAxiwA9gBAcICGRAuGIAEGIoFGEMYxwEYrwEYyAMYsAPYAQHCAgQQLhgnwgIFEAAYgATCAgoQABiABBgUGIcCwgIKEAAYgAQYigUYQ8ICERAuGJcFGNwEGN4EGOAE2AEBwgIEECMYJ8ICChAjGPAFGMkCGCfCAg0QLhiABBiKBRhDGNQCwgIQEC4YgAQYigUYQxjHARivAcICBxAjGOoCGCfCAgcQLhjqAhgnwgINECMY8AUYyQIY6gIYJ8ICDRAjGMkCGPAFGOoCGCfCAhMQABiABBiKBRhDGOoCGLQC2AEBwgIWEC4YgAQYigUYQxjIAxjqAhi0AtgBAcICHBAuGIAEGIoFGEMYxwEYrwEYyAMY6gIYtALYAQHCAgoQIxjJAhjwBRgnwgIKEC4YgAQYigUYQ8ICDhAAGIAEGIoFGLEDGIMBwgILEAAYgAQYigUYsQPCAg4QLhiABBixAxjHARjRA8ICCxAAGIAEGLEDGIMBwgINEC4YQxixAxiABBiKBcICDhAuGMcBGLEDGNEDGIAEwgILEC4YgAQYxwEYrwHCAgoQLhgKGLEDGIAEmAMPiAYBkAYTugYGCAEQARgJkgcJMi40LjMuNy0xoAfckAOyBwUwLjQuM7gH-wrCBwkwLjEuMC44LjHIB3g&sclient=gws-wiz-serp" 
  target="_blank">Learn More about São Paulo</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG23} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Brasília</Card.Title>
                <Card.Text>
                  Brasília, the modern capital of Brazil, is known for its unique architecture, wide.
                </Card.Text>
                <Button variant="primary" as="a" href="https://www.google.com/search?q=brasilia+brazil&client=opera&sca_esv=ba722af899ebaa25&sxsrf=AE3TifOiS-tmOpzOqa_ZfwjCv6r0-mrZpg%3A1759609324396&ei=7IHhaJH4F_7r7M8PrIvvuAo&gs_ssp=eJzj4tDP1TcwzKiMN2D04k8qSizOzMlMVAAyqjJzAHK-CPQ&oq=brasili&gs_lp=Egxnd3Mtd2l6LXNlcnAiB2JyYXNpbGkqAggAMgoQLhhDGIAEGIoFMgUQABiABDIFEAAYgAQyBxAAGIAEGAoyBxAuGIAEGAoyBxAuGIAEGAoyBxAAGIAEGAoyBxAuGIAEGAoyBxAAGIAEGAoyBxAAGIAEGAoyGRAuGEMYgAQYigUYlwUY3AQY3gQY4ATYAQFImltQ3wFYqUhwA3gBkAEEmAHPAqABmRyqAQgwLjEyLjUuMbgBAcgBAPgBAZgCDaACqBqoAhTCAgoQABhHGNYEGLADwgINEAAYgAQYigUYQxiwA8ICDhAAGOQCGNYEGLAD2AEBwgITEC4YQxiABBiKBRjIAxiwA9gBAcICExAuGIAEGIoFGEMYyAMYsAPYAQHCAgQQLhgnwgIKEAAYgAQYFBiHAsICERAuGJcFGNwEGN4EGOAE2AEBwgIHECMY6gIYJ8ICBxAuGOoCGCfCAg0QIxjJAhjwBRjqAhgnwgITEAAYgAQYigUYQxjqAhi0AtgBAcICExAuGIAEGIoFGEMY6gIYtALYAQHCAgQQIxgnwgIKECMY8AUYyQIYJ8ICChAuGIAEGIoFGEPCAgoQABiABBiKBRhDwgILEC4YgwEYsQMYgATCAhEQLhiABBiKBRixAxjHARjRA8ICCxAAGIAEGLEDGIMBwgIIEAAYgAQYsQPCAg4QABiABBiKBRixAxiDAcICGRAuGIAEGIoFGEMYlwUY3AQY3gQY4ATYAQHCAgoQIxjJAhjwBRgnwgIQEC4YgAQYigUYQxixAxiDAcICDhAuGIAEGLEDGMcBGK8BwgIIEC4YgAQYywHCAggQLhjLARiABMICBRAuGIAEwgIIEAAYgAQYywGYAwuIBgGQBhK6BgYIARABGAmSBwkzLjMuNi43LTGgB8b9AbIHBTAuMy42uAexDsIHBTItNS44yAd0&sclient=gws-wiz-serp">Learn More about Brasília</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      
      {/* Brazilian Food */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Brazilian Food</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"169px"}} variant="top" src={IMG24} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Pão de Queijo</Card.Title>
                <Card.Text>
                  Pão de Queijo are small cheese bread balls made from tapioca flour.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
           <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"169px"}} variant="top" src={IMG25} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Brigadeiro</Card.Title>
                <Card.Text>
                  Brigadeiro is Brazil’s beloved chocolate dessert made from condensed milk, cocoa.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"169px"}} variant="top" src={IMG26} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Feijoada</Card.Title>
                <Card.Text>
                  Feijoada is Brazil’s most traditional dish — a rich black bean stew with pork.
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
