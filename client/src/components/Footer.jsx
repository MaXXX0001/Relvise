export default function Footer() {
  return (
    <footer className="page__footer footer">
      <div className="footer__top footer-top">
        <div className="conteiner">
          <div className="footer-top__inner footer-top-items">
            <div className="footer-top-items__column footer-column-item">
              <div className="footer-column-item__title">About the Company</div>
              <nav className="footer-column-item__nav footer-nav">
                <ul className="footer-nav__list">
                  <li className="footer-nav__item"><a className="footer-nav__link" href="#">About Us</a></li>
                  <li className="footer-nav__item"><a className="footer-nav__link" href="#">Careers</a></li>
                  <li className="footer-nav__item"><a className="footer-nav__link" href="#">We&apos;re Hiring</a></li>
                  <li className="footer-nav__item"><a className="footer-nav__link" href="#">Blog</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div className="footer__bottom footer-bottom">
        <div className="conteiner">
          <div className="footer-bottom__inner footer-bottom-items">
            <div className="footer-bottom-items__text">Made by Alienin Maksym</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
