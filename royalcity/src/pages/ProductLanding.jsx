import '../styles/ProductLanding.css';

function ProductLanding() {
  return (
    <div className='product-landing'>
      <header className='product-landing__header'>
        <h1 className='product-landing__title'>Solara Charge</h1>
      </header>

      <main className='product-landing__main'>
        <section className='product-landing__hero' aria-label='Product image'>
          <img
            className='product-landing__image'
            src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5LsWkb2wEx6yBF7PY1yX57MsQKKq6BFtxCYQ4O2IXdFahlhehMG3p4_XZ&s=10'
            alt='Solara Charge portable solar power bank'
          />
        </section>

        <section className='product-landing__description'>
          <p>
            Solara Charge is a portable solar power bank built for trails,
            travel, and everyday carry. Clip it to your pack, let the sun refill
            it while you move, and keep your phone ready without hunting for an
            outlet.
          </p>
        </section>

        <section
          className='product-landing__features'
          aria-labelledby='features-heading'
        >
          <h2 id='features-heading' className='product-landing__features-title'>
            Features
          </h2>
          <ul className='product-landing__feature-list'>
            <li className='product-landing__feature'>
              <h3>All-day solar top-up</h3>
              <p>
                High-efficiency panels trickle-charge on the go so you stay
                powered outdoors.
              </p>
            </li>
            <li className='product-landing__feature'>
              <h3>Weatherproof shell</h3>
              <p>
                A sealed, dust- and splash-resistant body handles rain, sand,
                and rough bags.
              </p>
            </li>
            <li className='product-landing__feature'>
              <h3>USB-C fast charge</h3>
              <p>
                One USB-C port delivers quick top-ups for phones, earbuds, and
                cameras.
              </p>
            </li>
          </ul>
        </section>
      </main>

      <footer className='product-landing__footer'>
        <h2 className='product-landing__footer-title'>Contact</h2>
        <address className='product-landing__contact'>
          <p>
            Email:{' '}
            <a href='mailto:hello@solaracharge.example'>
              hello@solaracharge.example
            </a>
          </p>
          <p>
            Phone: <a href='tel:+15550123456'>+1 (555) 012-3456</a>
          </p>
          <p>120 Harbor Lane, Suite 4, Portland, OR 97201</p>
        </address>
      </footer>
    </div>
  );
}

export default ProductLanding;
