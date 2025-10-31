import './Footer.css'

const Footer = () => {
     const myCopyRights = 'LOGESH P';
  return (
    <>

    <div className="footer-social-link" id='footer'>
    <div className="footer-section text-secondary">
     &copy; 2025 {myCopyRights} All rights reserved.
    </div>

    <div className="footer-social-links">
       <a href="#" className="arrow-up">
        <i class="fa-solid fa-arrow-up arrow-up ms-5 text-white me-5"></i>
      </a>

    </div>
    </div>

    </>
  )
}

export default Footer