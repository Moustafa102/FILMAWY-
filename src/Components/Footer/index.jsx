
export default function Footer() {
    return (
        <footer className="bg-dark text-white text-center py-4 border-top border-secondary">
            <div className="container">
                <h5 className="text-danger fw-bold mb-3">FILMAWY</h5>

                <div className="text-secondary small">
                    © 2026 Copyright: 
                    <span className="text-white ms-1 fw-semibold">Moustafa Shokry</span>
                </div>

                <div className="mt-3">
                    <a href="#" className="text-secondary me-3 text-decoration-none">Privacy Policy</a>
                    <a href="#" className="text-secondary text-decoration-none">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}