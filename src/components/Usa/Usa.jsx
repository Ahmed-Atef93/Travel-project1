import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import IMG30 from '../../assets/Images/freedom.jpg'
import IMG31 from '../../assets/Images/centr.jpg'
import IMG32 from '../../assets/Images/los.jpg'
import IMG34 from '../../assets/Images/chi.jpg'
import IMG33 from '../../assets/Images/hum.jpg'
import IMG35 from '../../assets/Images/hot.jpg'
import IMG36 from '../../assets/Images/apple.jpg'
import VIDEO3 from '../../assets/videos/Usa tourism.mp4'
export default function Usa() {
  return (
    <>
    <div className='USA'>
      <h1>USA</h1>
      <p>Usa the land of freedom and opportunity</p>
      
    </div>
    <div className='USA-m'>
      {/* Hero Section */}
      <div
        className="hero-section text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${IMG30})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh"
        }}
      >
        <h1 className="fw-bold display-3 bg-dark bg-opacity-50 p-3 rounded">Discover USA </h1>
      </div>
       {/* Video Section */}
      <Container className="my-5 text-center">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="mb-4">Explore USA</h2>
        <p className="lead">Home of innovation, power, and diversity.</p>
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
        <source src={VIDEO3} type="video/mp4" />
        </video>
        </div>
      </Container>
       {/* Famous Places */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4">Famous Places</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"237px"}} variant="top" src={IMG31} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>New York</Card.Title>
                <Card.Text>
                  The city that never sleeps — full of lights, culture, and endless energy.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=new+york+&client=opera&sca_esv=ba722af899ebaa25&sxsrf=AE3TifO7FMSF6uMTOgPB9uLgtdIa1KNl_Q%3A1759612291880&ei=g43haPq9NenW7M8P4IbtqAo&ved=0ahUKEwi6i-bMuouQAxVpK_sDHWBDG6UQ4dUDCBA&uact=5&oq=new+york+&gs_lp=Egxnd3Mtd2l6LXNlcnAiCW5ldyB5b3JrIDIKEC4YrwEYxwEYJzIIEAAYgAQYsQMyBRAAGIAEMgUQABiABDIKEAAYgAQYFBiHAjIFEAAYgAQyBRAAGIAEMgUQABiABDILEC4YgAQYsQMYgwEyBRAAGIAEMhcQLhivARjHARiXBRjcBBjeBBjgBNgBAUjjEVCSAlilDHABeAGQAQCYAb8BoAHnDKoBBDAuMTG4AQPIAQD4AQGYAgSgAowEwgIKEAAYRxjWBBiwA8ICDRAAGIAEGIoFGEMYsAPCAg0QLhhDGIAEGIoFGLADwgIOEAAY5AIY1gQYsAPYAQHCAhkQLhhDGK8BGMcBGIAEGIoFGMgDGLAD2AEBwgIZEC4YgAQYigUYQxjHARivARjIAxiwA9gBAcICCBAuGLEDGIAEwgIFEC4YgATCAg4QLhiABBjHARivARiYBZgDAIgGAZAGE7oGBggBEAEYCZIHBTEuMi4xoAfwgQGyBwUwLjIuMbgHgATCBwUyLTIuMsgHIA&sclient=gws-wiz-serp" 
  target="_blank">Learn More about New York</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG32} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Los Angeles</Card.Title>
                <Card.Text>
                  Home of Hollywood, beautiful beaches, and sunny weather all year round.
                </Card.Text>
                <Button variant="primary"  as="a" 
  href="https://www.google.com/search?q=los+angeles&client=opera&sca_esv=ba722af899ebaa25&sxsrf=AE3TifP9aaOuvsXfNWS8hLtCs84J2jsEPg%3A1759612297069&ei=iY3haJKABPzr7M8PrdXooAk&gs_ssp=eJzj4tLP1TcwNihMMi4xYPTizskvVkjMS0_NSS0GAFuqB8A&oq=lo&gs_lp=Egxnd3Mtd2l6LXNlcnAiAmxvKgIIADIKEC4YgAQYigUYQzIKEC4YgAQYigUYQzIKEC4YgAQYigUYQzIKEC4YgAQYigUYQzIKEAAYgAQYigUYQzIKEC4YgAQYigUYQzIKEAAYgAQYigUYQzIKEAAYgAQYigUYQzIKEC4YgAQYigUYQzIOEAAYgAQYigUYsQMYgwEyGRAuGIAEGIoFGEMYlwUY3AQY3gQY4ATYAQFI5vcVUNjUFVjb5hVwA3gBkAEAmAHgAaABpgqqAQUwLjYuMrgBAcgBAPgBAZgCCaAC2xWoAhDCAg0QLhjHARivARiwAxgnwgIKEAAYRxjWBBiwA8ICDRAuGEMYgAQYigUYsAPCAg0QABiABBiKBRhDGLADwgIOEAAY5AIY1gQYsAPYAQHCAhMQLhiABBiKBRhDGMgDGLAD2AEBwgIZEC4YgAQYigUYQxjHARivARjIAxiwA9gBAcICBBAjGCfCAg0QLhhDGLEDGIAEGIoFwgINEAAYgAQYigUYQxixA8ICEBAuGIAEGIoFGEMYsQMYgwHCAhAQLhiABBiKBRhDGMcBGK8BwgIKEC4YQxiABBiKBcICChAjGPAFGMkCGCfCAgcQIxjqAhgnwgIHEC4Y6gIYJ8ICFhAuGIAEGIoFGEMYyAMY6gIYtALYAQHCAgoQIxjJAhjwBRgnwgILEC4YgwEYsQMYgATCAhEQLhiABBixAxiDARjHARjRA8ICBRAuGIAEmAMJiAYBkAYTugYGCAEQARgJkgcJMy4zLjIuNy0xoAfNc7IHBTAuMy4yuAeNB8IHBTItNy4yyAc7&sclient=gws-wiz-serp" 
  target="_blank">Learn More about Los Angeles</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img variant="top" src={IMG34} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Chicago</Card.Title>
                <Card.Text>
                  Known for its amazing architecture, deep-dish pizza, and stunning skyline.
                </Card.Text>
                <Button variant="primary" as="a" href="https://www.google.com/search?q=chicago&client=opera&sca_esv=ba722af899ebaa25&sxsrf=AE3TifOEqJccItgc_1k7kwNj6jfc38YE4g%3A1759612806909&ei=ho_haJCmN_ylkdUP4pinyAY&gs_ssp=eJzj4tDP1TcwjE8xMWD0Yk_OyExOTM8HADJsBYY&oq=Chicago&gs_lp=Egxnd3Mtd2l6LXNlcnAiB0NoaWNhZ28qAggAMg0QLhhDGLEDGIAEGIoFMgoQABiABBiKBRhDMgoQABiABBiKBRhDMgoQLhiABBiKBRhDMhAQLhiABBiKBRhDGLEDGIMBMgoQLhiABBiKBRhDMg0QLhiABBiKBRhDGLEDMhAQLhiABBiKBRhDGLEDGIMBMgsQLhiABBixAxiDATILEC4YgAQYsQMYgwEyHBAuGEMYsQMYgAQYigUYlwUY3AQY3gQY4ATYAQFIkCtQoQRYuBpwAngBkAEAmAGbAqAB-wyqAQYwLjEwLjG4AQHIAQD4AQH4AQKYAgagAq8TqAITwgIKEAAYRxjWBBiwA8ICDRAAGIAEGIoFGEMYsAPCAg4QABjkAhjWBBiwA9gBAcICExAuGIAEGIoFGEMYyAMYsAPYAQHCAgQQLhgnwgIREC4YlwUY3AQY3gQY4ATYAQHCAgQQIxgnwgIKECMYyQIY8AUYJ8ICBxAuGOoCGCfCAgcQIxjqAhgnwgITEAAYgAQYigUYQxjqAhi0AtgBAcICFhAuGIAEGIoFGEMYyAMY6gIYtALYAQGYAw-IBgGQBhO6BgYIARABGAmSBwkyLjEuMi43LTGgB7egAbIHBTAuMS4yuAf2BMIHBTItMi40yAc3&sclient=gws-wiz-serp">Learn More about Chicago</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      
      {/* USA Food */}
      <Container className="my-5">
        <h2 style={{fontStyle:"italic",fontWeight:"bold"}} className="text-center mb-4"> American Food</h2>
        <Row>
          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"169px"}} variant="top" src={IMG33} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Hamburger</Card.Title>
                <Card.Text>
                  The classic American dish loved worldwide — juicy beef patty in a soft bun.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
           <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"169px"}} variant="top" src={IMG35} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Hot Dog</Card.Title>
                <Card.Text>
                  A quick and tasty street food favorite, perfect for baseball games and summer barbecues.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="mb-4 shadow">
              <Card.Img style={{height:"169px"}} variant="top" src={IMG36} />
              <Card.Body>
                <Card.Title style={{fontWeight:"bold"}}>Apple Pie</Card.Title>
                <Card.Text>
                  The symbol of American comfort food — sweet apples baked in a buttery crust.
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
