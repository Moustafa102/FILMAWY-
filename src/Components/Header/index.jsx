import { useRef} from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';

function Header() {
    const { t, i18n } = useTranslation();
    const lang = useRef("en");

    const changeLanguage = () => {
        const selectedLang = lang.current === "en" ? "ar" : "en"
        i18n.changeLanguage(selectedLang);
        lang.current = selectedLang;
        if (selectedLang === "ar") {
            document.documentElement.dir = "rtl";
        } else {
            document.documentElement.dir = "ltr";
        }
    }

    return (
        <Navbar collapseOnSelect expand="lg" bg='dark' data-bs-theme="dark" className="py-3 shadow">
            <Container>
                <Navbar.Brand href="#home" className="fw-bold fs-3 text-danger" style={{ letterSpacing: '1px' }}>{t("FILMAWY")}</Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto ms-lg-4">
                        <Nav.Link as={NavLink} to="/movies" className="fw-bold">{t("movies")}</Nav.Link>
                        <Nav.Link as={NavLink} to="/favorite" className="fw-bold">{t("favorit")}</Nav.Link>
                    </Nav>

                    <Nav>e
                        <Nav.Link href="#" className="fw-bold" onClick={() => changeLanguage()}>{lang.current === "en" ? "AR" : "EN"}</Nav.Link>
                        <Nav.Link href="/login" className="fw-bold">{t("login")}</Nav.Link>
                        <Nav.Link eventKey={2} href="/register" className="btn btn-danger text-white px-4 ms-lg-3 rounded-pill fw-bold"
                            style={{ backgroundColor: '#e50914', border: 'none' }}> {t("register")}</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
export default Header;