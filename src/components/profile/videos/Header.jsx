import { Col} from "react-bootstrap";
import "./Header.css"
export default function Headers() {
    return<>
        <Col md={6}>
          <div className="d-flex align-items-center">
              <img src="/logo.jpg" alt="logo" className="logo_h" />
              <h4 className="ms-3">SMART OLAM</h4>
          </div>
        </Col>

        <Col md={6}>
          <div className="d-flex align-items-center justify-content-end">
            <h4 className="fw-semibold me-3">Alisher Hakimov</h4>
            <div
              style={{
                width: 35,
                height: 35,
                background: "yellow",
                borderRadius: "50%",
              }}
            ></div>
          </div>
        </Col>
       

            
    </>
}