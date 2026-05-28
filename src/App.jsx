import React, { useState } from 'react';

const games = [
  {
    id: 'god-of-war-ragnarok',
    title: 'God of War Ragnarok',
    category: 'PS5 / PC',
    price: '$49.99',
    priceValue: 49.99,
    releaseDate: 'November 9, 2022',
    developer: 'Santa Monica Studio',
    rating: 4.8,
    stock: 18,
    description:
      'An action-adventure game following Kratos and Atreus across the Nine Realms during the events of Ragnarok.',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800',
    alt: 'God of War style game setup'
  },
  {
    id: 'call-of-duty-modern-warfare',
    title: 'Call of Duty: Modern Warfare',
    category: 'PC / Xbox / PS5',
    price: '$39.99',
    priceValue: 39.99,
    releaseDate: 'October 25, 2019',
    developer: 'Infinity Ward',
    rating: 4.5,
    stock: 24,
    description:
      'A first-person shooter with cinematic campaign missions, competitive multiplayer, and tactical combat.',
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=800',
    alt: 'Gaming controller'
  },
  {
    id: 'ea-sports-fc-24',
    title: 'EA Sports FC 24',
    category: 'PS5 / Xbox',
    price: '$44.99',
    priceValue: 44.99,
    releaseDate: 'September 29, 2023',
    developer: 'EA Vancouver and EA Romania',
    rating: 4.3,
    stock: 16,
    description:
      'A football simulation game with updated teams, player ratings, tournaments, and local or online matches.',
    image: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=800',
    alt: 'Arcade football game'
  },
  {
    id: 'minecraft',
    title: 'Minecraft',
    category: 'PC / Mobile / Switch',
    price: '$26.99',
    priceValue: 26.99,
    releaseDate: 'November 18, 2011',
    developer: 'Mojang Studios',
    rating: 4.9,
    stock: 35,
    description:
      'A sandbox adventure where players mine resources, build worlds, craft tools, and survive alone or with friends.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
    alt: 'Gaming keyboard and monitor'
  },
  {
    id: 'grand-theft-auto-v',
    title: 'Grand Theft Auto V',
    category: 'PC / PS5 / Xbox',
    price: '$29.99',
    priceValue: 29.99,
    releaseDate: 'September 17, 2013',
    developer: 'Rockstar North',
    rating: 4.7,
    stock: 21,
    description:
      'An open-world action game set in Los Santos with story missions, driving, heists, and online multiplayer.',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800',
    alt: 'Console gaming station'
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077',
    category: 'PC / PS5 / Xbox',
    price: '$34.99',
    priceValue: 34.99,
    releaseDate: 'December 10, 2020',
    developer: 'CD Projekt Red',
    rating: 4.4,
    stock: 14,
    description:
      'An open-world sci-fi RPG set in Night City, focused on character choices, combat, upgrades, and story quests.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
    alt: 'Retro neon gaming devices'
  }
];

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'store', label: 'Store' },
  { id: 'details', label: 'Details' },
  { id: 'cart', label: 'Cart' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'faq', label: 'FAQ' }
];

const reviews = [
  {
    gameId: 'god-of-war-ragnarok',
    name: 'Karim A.',
    rating: 5,
    comment: 'Excellent story and combat. The PS5 version runs very smoothly.'
  },
  {
    gameId: 'minecraft',
    name: 'Lina M.',
    rating: 5,
    comment: 'Still one of the best games for creativity, survival, and playing with friends.'
  },
  {
    gameId: 'grand-theft-auto-v',
    name: 'Omar H.',
    rating: 4,
    comment: 'Huge world, fun missions, and a lot to do online. Great value for the price.'
  },
  {
    gameId: 'cyberpunk-2077',
    name: 'Nour S.',
    rating: 4,
    comment: 'Night City looks amazing, and the upgrades made the game much better.'
  }
];

const faqs = [
  {
    question: 'How can I purchase a game?',
    answer:
      'You can purchase a game by adding it to your cart and then proceeding to checkout. We will send the activation code to your email immediately after payment is completed.'
  },
  {
    question: 'What payment methods are available?',
    answer: 'We accept all credit cards, PayPal, and gift cards.'
  },
  {
    question: 'How much does shipping cost?',
    answer: 'Shipping is free for all orders over $50. For orders under $50, shipping costs $5.'
  },
  {
    question: 'Can I return a game?',
    answer:
      'Yes, you can return a game within 14 days of purchase as long as the activation code has not been used.'
  },
  {
    question: 'How long does delivery take?',
    answer: 'Digital game delivery is instant via email. Physical games take 3-5 business days.'
  },
  {
    question: 'Are the games original?',
    answer: 'Yes, all games we offer are 100% original and supported by official developers.'
  }
];

function Header({ currentPage, onNavigate }) {
  return (
    <header>
      <nav>
        <div className="logo" onClick={() => onNavigate('home')}>
          GAME<span>STORE</span>
        </div>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={currentPage === item.id ? 'active' : ''}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.id);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <p>Copyright 2026 GameStore - All Rights Reserved</p>
      <p>Best online video games store</p>
    </footer>
  );
}

function GameCard({ game, onAddToCart, onViewDetails }) {
  return (
    <article className="game-card">
      <img src={game.image} alt={game.alt} className="game-img" />
      <div className="game-info">
        <h3 className="game-title">{game.title}</h3>
        <p className="game-category">{game.category}</p>
        <p className="game-price">{game.price}</p>
        <div className="card-actions">
          <button className="btn btn-small" type="button" onClick={() => onViewDetails(game.id)}>
            Details
          </button>
          <button className="btn btn-small btn-secondary" type="button" onClick={() => onAddToCart(game.id)}>
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

function Home({ onNavigate, onAddToCart, onViewDetails }) {
  const bestSellers = games.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Latest Games at Best Prices</h1>
          <p>Shop now and get up to 50% off on new games</p>
          <a
            href="#store"
            className="btn"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('store');
            }}
          >
            Shop Now
          </a>
        </div>
      </section>
      <section className="section">
        <h2 className="section-title">Best Sellers</h2>
        <div className="games-grid">
          {bestSellers.map((game) => (
            <GameCard
              key={game.title}
              game={game}
              onAddToCart={onAddToCart}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function Store({ onAddToCart, onViewDetails }) {
  return (
    <section className="section">
      <h2 className="section-title">All Games</h2>
      <div className="games-grid">
        {games.map((game) => (
          <GameCard
            key={game.title}
            game={game}
            onAddToCart={onAddToCart}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </section>
  );
}

function GameDetails({ game, onAddToCart }) {
  return (
    <section className="section">
      <h2 className="section-title">Game Details</h2>
      <div className="details-layout">
        <img src={game.image} alt={game.alt} className="details-img" />
        <div className="details-info">
          <h3>{game.title}</h3>
          <p>{game.description}</p>
          <div className="details-list">
            <span>Platforms: {game.category}</span>
            <span>Developer: {game.developer}</span>
            <span>Release Date: {game.releaseDate}</span>
            <span>Rating: {game.rating} / 5</span>
            <span>Available Stock: {game.stock}</span>
          </div>
          <p className="game-price">{game.price}</p>
          <button className="btn" type="button" onClick={() => onAddToCart(game.id)}>
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

function Cart({ cartItems, onRemoveFromCart }) {
  const subtotal = cartItems.reduce((total, item) => total + item.game.priceValue * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <section className="section">
      <h2 className="section-title">Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add games from the Store page to see your order total here.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.game.id}>
                <img src={item.game.image} alt={item.game.alt} />
                <div>
                  <h3>{item.game.title}</h3>
                  <p>{item.game.category}</p>
                  <p>
                    {item.quantity} x {item.game.price}
                  </p>
                </div>
                <button type="button" onClick={() => onRemoveFromCart(item.game.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>
          <aside className="order-summary">
            <h3>Order Summary</h3>
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Tax: ${tax.toFixed(2)}</p>
            <p className="summary-total">Total: ${total.toFixed(2)}</p>
            <button className="btn" type="button">
              Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

function Reviews() {
  return (
    <section className="section">
      <h2 className="section-title">Customer Reviews</h2>
      <div className="reviews-grid">
        {reviews.map((review) => {
          const game = games.find((item) => item.id === review.gameId);
          return (
            <article className="review-card" key={`${review.gameId}-${review.name}`}>
              <h3>{game.title}</h3>
              <p className="review-rating">Rating: {review.rating} / 5</p>
              <p>{review.comment}</p>
              <span>{review.name}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function About() {
  const features = [
    ['Free Shipping', 'On all orders over $50'],
    ['Quality Guarantee', '100% original games'],
    ['Secure Payment', 'Multiple payment methods'],
    ['24/7 Support', 'Round the clock support team']
  ];

  return (
    <section className="section">
      <h2 className="section-title">About Us</h2>
      <div className="about-content">
        <div className="about-text">
          <h3>Welcome to GameStore</h3>
          <p>
            GameStore is an online store specialized in selling video games at the best prices.
            We were founded in 2020 to provide a unique shopping experience for game lovers around
            the world.
          </p>
          <p>
            We offer a wide range of games for all platforms: PlayStation, Xbox, PC, and Nintendo
            Switch. All our games are 100% original and guaranteed.
          </p>
          <p>
            Our team works hard to provide the latest releases and the best exclusive offers for
            our valued customers.
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800"
          alt="Gaming lounge"
          className="about-img"
        />
      </div>
      <div className="features">
        {features.map(([title, text]) => (
          <article className="feature" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="section">
      <h2 className="section-title">Contact Us</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" placeholder="Enter your name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input id="email" type="email" placeholder="example@email.com" required />
        </div>
        <div className="form-group">
          <label htmlFor="type">Inquiry Type</label>
          <select id="type">
            <option>Product Inquiry</option>
            <option>Order Issue</option>
            <option>Suggestion</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" rows="5" placeholder="Write your message here..." required />
        </div>
        <button type="submit" className="btn" style={{ width: '100%' }}>
          Send Message
        </button>
        {sent && <p className="form-success">Thank you. Your message has been received.</p>}
      </form>
    </section>
  );
}

function Faq() {
  return (
    <section className="section">
      <h2 className="section-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq) => (
          <article className="faq-item" key={faq.question}>
            <h3 className="faq-question">{faq.question}</h3>
            <p className="faq-answer">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const pageId = window.location.hash.replace('#', '');
    return navItems.some((item) => item.id === pageId) ? pageId : 'home';
  });
  const [selectedGameId, setSelectedGameId] = useState(games[0].id);
  const [cart, setCart] = useState([]);

  const selectedGame = games.find((game) => game.id === selectedGameId) || games[0];
  const cartItems = cart.map((item) => ({
    ...item,
    game: games.find((game) => game.id === item.gameId)
  }));

  function navigate(pageId) {
    setCurrentPage(pageId);
    window.location.hash = pageId;
  }

  function viewDetails(gameId) {
    setSelectedGameId(gameId);
    navigate('details');
  }

  function addToCart(gameId) {
    setCart((items) => {
      const existingItem = items.find((item) => item.gameId === gameId);

      if (existingItem) {
        return items.map((item) =>
          item.gameId === gameId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...items, { gameId, quantity: 1 }];
    });
  }

  function removeFromCart(gameId) {
    setCart((items) => items.filter((item) => item.gameId !== gameId));
  }

  const pages = {
    home: <Home onNavigate={navigate} onAddToCart={addToCart} onViewDetails={viewDetails} />,
    store: <Store onAddToCart={addToCart} onViewDetails={viewDetails} />,
    details: <GameDetails game={selectedGame} onAddToCart={addToCart} />,
    cart: <Cart cartItems={cartItems} onRemoveFromCart={removeFromCart} />,
    reviews: <Reviews />,
    about: <About />,
    contact: <Contact />,
    faq: <Faq />
  };

  return (
    <>
      <Header currentPage={currentPage} onNavigate={navigate} />
      <main>{pages[currentPage]}</main>
      <Footer />
    </>
  );
}

export default App;
