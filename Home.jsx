// import React from "react";
import { useEffect, useState } from "react";
import { CiHeart, CiShuffle } from "react-icons/ci";
import { 
  FaYoutube, FaLinkedinIn, FaTwitter, FaFacebookF, 
  FaStar, FaHeart, FaEye, FaShareAlt, FaArrowRight, FaSyncAlt,  FaTag, FaClock, FaBoxOpen, FaThumbsUp
} from "react-icons/fa";

import { MdArrowOutward } from "react-icons/md";
// import { FaTag, FaClock } from "react-icons/fa";
// import { FaBoxOpen, FaThumbsUp } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

// --- DATA CONSTANTS ---
const categories = [
  { icon: <img src="/images/vegetable1.png" alt="Vegetable" />, title: "Vegetable", items: 25, color: "#4CAF50" },
  { icon: <img src="/images/fruits1.png" alt="Fresh Fruits" />, title: "Fresh Fruits", items: 25, color: "#FF6FA5" },
  { icon: <img src="/images/milk.png" alt="Milk" />, title: "Milk & Dairy", items: 25, color: "#6C8EF5" },
  { icon: <img src="/images/coffee.png" alt="Milk" />, title: "Coffee & Drinks", items: 25, color: "#F39C12" },
  { icon: <img src="/images/meat.png" alt="Milk" />, title: "Meat", items: 25, color: "#E74C3C" },
  { icon: <img src="/images/cleaning.png" alt="Milk" />, title: "Cleaning Essential", items: 25, color: "#7D9DFF" }
];

const featuredProducts = [
  { id: 1, name: "Strawberry Fruit", image: "/images/strawberry.png", oldPrice: "$230.00", price: "$180.00" },
  { id: 2, name: "Fresh Tomato", image: "/images/tomato.png", oldPrice: "$120.00", price: "$100.00" },
  { id: 3, name: "Fresh Tomato", image: "/images/tomato.png", oldPrice: "$120.00", price: "$100.00" },
  { id: 4, name: "European Lemon", image: "/images/lemon.png", oldPrice: "$750.00", price: "$650.00" },
  { id: 5, name: "European Lemon", image: "/images/lemon.png", oldPrice: "$30.00", price: "$20.00" },
  { id: 6, name: "Fresh Tomato", image: "/images/tomato.png", oldPrice: "$550.00", price: "$420.00" },
  { id: 7, name: "Fresh Tomato", image: "/images/tomato.png", oldPrice: "$550.00", price: "$420.00" },
  { id: 8, name: "Fresh Tomato", image: "/images/strawberry.png", oldPrice: "$550.00", price: "$420.00" }
];

const trendingProducts = [
  { id: 1, name: "Popped Rice Crisps Snacks Chocolate.", image: "/images/apple.png", price: "$140.00", category: "Fruit" },
  { id: 2, name: "Popped Rice Crisps Snacks Chocolate.", image: "/images/apple-black.png", price: "$140.00", category: "Vegetable", discount: "-12% OFF" },
  { id: 3, name: "Popped Rice Crisps Snacks Chocolate.", image: "/images/pinut.png", price: "$140.00", category: "Nuts" },
  { id: 4, name: "Popped Rice Crisps Snacks Chocolate.", image: "/images/seafood.png", price: "$140.00", category: "SeaFood" },
];

const deals = [
  {
    id: 1,
    name: "European Lemon Zest",
    image: "/images/strawberry.png",
    oldPrice: "$240.00",
    price: "$140.00",
  },
  {
    id: 2,
    name: "European Lemon Zest",
    image: "/images/tomato.png",
    oldPrice: "$240.00",
    price: "$140.00",
  },
  {
    id: 3,
    name: "European Lemon Zest",
    image: "/images/lemon.png",
    oldPrice: "$240.00",
    price: "$140.00",
  },
  {
    id: 4,
    name: "European Lemon Zest",
    image: "/images/lemon.png",
    oldPrice: "$240.00",
    price: "$140.00",
  },
];
const Testimonial = () => {
  const avatars = [
    "https://i.pravatar.cc/150?u=1",
    "https://i.pravatar.cc/150?u=2",
    "https://i.pravatar.cc/150?u=3", // Featured center
    "https://i.pravatar.cc/150?u=4",
    "https://i.pravatar.cc/150?u=5"
  ]};

const testimonials = [
  {
    id: 1,
    name: "Rasmus Geisler",
    image: "/images/client-1.png",
    text: "Distinctively unleash business technologies without backend metrics. Conveniently network distributed core competencies."
  },
  {
    id: 2,
    name: "John Doe",
    image: "/images/client-2.png",
    text: "Completely reinvent business ideas and integrate backward-compatible solutions efficiently."
  },
  {
    id: 3,
    name: "Sarah Smith",
    image: "/images/client-3.png",
    text: "Seamlessly visualize quality intellectual capital without superior collaboration."
  },
  {
    id: 4,
    name: "David Lee",
    image: "/images/client-4.png",
    text: "Progressively maintain extensive infomediaries via extensible niches."
  },
  {
    id: 5,
    name: "Emma Watson",
    image: "/images/client-5.png",
    text: "Objectively innovate empowered manufactured products whereas parallel platforms."
  }
];

const posts = [
  {
    id: 1,
    image: "/images/blog-thumb-1.jpg",
    category: "Organic Vegetable",
    date: "May 24, 2022",
    title: "Holiday Home Delivery We have Recently Ordered",
  },
  {
    id: 2,
    image: "/images/blog-thumb-2.jpg",
    category: "Organic Vegetable",
    date: "May 24, 2022",
    title: "Holiday Home Delivery We have Recently Ordered",
  },
  {
    id: 3,
    image: "/images/blog-thumb-3.jpg",
    category: "Organic Vegetable",
    date: "May 24, 2022",
    title: "Holiday Home Delivery We have Recently Ordered",
  },
];
// const [loading, setLoading] = useState(true);

function Home() {
  const [active, setActive] = useState("all");
const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    // document.title = "./public/images/logo-white.png";
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      // .then(() => setLoading(false))
      .catch(() => setLoading(false));
  }, []);

  // return loading ? <h1>Loading...</h1> : <h1>Data Loaded</h1>;


  return (
    <main className="main-wrapper">
      {/* const [activeTab, setActiveTab] = useState("All Products"); */}
      {/* 1. HERO SECTION */}
      <section className="hero">
        <div className="social-sidebar">
          <FaYoutube /> <FaLinkedinIn /> <FaTwitter /> <FaFacebookF />
          <div className="divider-line"></div>
          <span className="follow-text">Follow On </span>
        </div>

        <div className="hero-left">
          <p className="tagline">Genuine 100% Organic Products</p>
          <h1>Online Fresh <br /> Grocery <span>Products</span></h1>
          <p className="description">Assertively target market-driven intellectual capital with worldwide human capital holistic.</p>
          <div className="buttons">
            <button className=" orange">Shop Now →</button>
            <button className=" green">About Us →</button>
          </div>
        </div>

        <div className="hero-right">
          <img className="groceries" src="/images/fruits.png" alt="groceries" />
          <img className="background" src="/images/hero-circle-lg.png" alt="background" />
          <img className="leaf-top" src="/images/leaf-shadow.png" alt="top leaf" />
          <img className="tree" src="/images/tree.png" alt="green branch" />
          <img className="lemon-slice-1" src="/images/orange-1.png" alt="lemon top" />
          <img className="lemon-slice-2" src="/images/orange-2.png" alt="lemon bottom" />
        </div>
      </section>

      {/* 2. CATEGORY SECTION */}
      <section className="category-section">
      <h2 className="title">Our Top Category</h2>

      <div className="category-container">
        {categories.map((cat, index) => (
          <div className="card" key={index}>
            
            <div className="arrow-bottom">
              <MdArrowOutward />
            </div>

            <div
              className="icon-box"
              style={{ borderColor: cat.color }}
            >
              <span
                className="icon-veg"
                style={{ color: cat.color }}
              >
                {cat.icon}
              </span>
            </div>

            <h3>{cat.title}</h3>

            <p>
              <span
                className="dot"
                style={{ background: cat.color }}
              ></span>
              {cat.items} Items
            </p>

          </div>
        ))}
      </div> 
    </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section className="featured-section">
        <h2 className="head">Featured Brand Products</h2>
        <p className="subtitle">Platform mindshare through effective infomediaries Dynamically implement.</p>
        <img src="/images/roll-1.png" alt="roll" className="roll-1" />
        <img src="/images/roll-2.png" alt="roll" className="roll-2" />
        <div className="product-grid">
          {featuredProducts.map((item) => (
            <div className="product-card" key={item.id}>
              <div className="product-img">
                <img src={item.image} alt={item.name} />
                <div className="overlay">
                  <span className="icon"><i className="fa-regular fa-heart"></i></span>
                  <span className="icon"><i class="fa-solid fa-eye"></i></span>
                  <span className="icon"><i class="fa-solid fa-share-nodes"></i></span>
                </div>
              </div>
              <div className="product-info">
                <div className="rating">
                  {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                  <span>(5.2k Reviews)</span>
                </div>
                <h3>{item.name}</h3>
                <div className="price">
                  <span className="old">{item.oldPrice}</span>
                  <span className="new">{item.price}</span>
                </div>
                <button className="shop-btn">Shop Now →</button>
              </div>
            </div>
          ))}
        </div>

        {/* 4.Poster Component Inside Featured Section */}
        <div className="poster"> 
          <div className="hero-content">
            <p className="style">100% Organic Products</p>
            <h4 className="style">Fresh Fruits</h4>
            <h3>Healthy Juice</h3>
            <p className="subtitle">Get 50% Off on Selected Organic Items</p>
            <button className="box-btn">Shop Now <FaArrowRight className="arrow" /></button>
          </div>
          <div className="hero-image">
            <img src="/images/pago.png" alt="Juice" className="main-img" />
          </div>
        </div>
      </section>

      {/* 5. TOP TRENDING PRODUCTS SECTION */}
      <section className="products-section">
        <Link to="/products" className="link">
        <div className="products-header">
          <h2>Top Trending Products</h2>
          <div className="tabs">
           <span className={active === "all" ? "active" : ""} onClick={() => setActive("all")}>
            <link to="/product-grid" />
                All Products
            </span>
            <span className={active === "sea" ? "active" : ""} onClick={() => setActive("sea")}>
              <link to="/trendingProducts.map((item))" />
                Sea Food
              </span>
            <span className={active === "veg" ? "active" : ""} onClick={() => setActive("veg")}>
                Vegetables
            </span>
            <span className={active === "beans" ? "active" : ""} onClick={() => setActive("beans")}>
                Beans & Peas
            </span>
          </div>
        </div>

        <div className="products-grid">
          {trendingProducts.map((item) => (
            <div className="card" key={item.id}>
              {item.discount && <span className="discount">{item.discount}</span>}
              <div className="card-img">
                <img src={item.image} alt={item.name} />
                <div className="icons-box">
                  <i className="fa-regular fa-heart"></i>
                  <i className="fa-solid fa-share-nodes"></i>
                  <i className="fa-solid fa-eye"></i>
                </div>
              </div>
              <div className="card-body">
                <p className="category">{item.category}</p>
                <h3>{item.name}</h3>
                <div className="rating">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                  <span>(5.2k Reviews)</span>
                </div>
                <h4 className="price">{item.price}</h4>
              </div>
              <div className="availability">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: "40%" }}></div>
                </div>
                <span>Available: <b>40/100</b></span>
              </div>
            </div>
          ))}
        </div></Link>
      </section> 
      
      {/* 6. Banner */}
      <section className="banner-section">
      {/* Card 1 */}
      <div className="banner-card yellow">
        <div className="content">
          <p className="tag">100% Pure Products</p>
          <h2>
            Fresh Fruits <br /> <span>Healthy Juice</span>
          </h2>
          <button>Shop Now →</button>
        </div>
        <img src="/images/banner-1.jpg" alt="juice" className="photo"/>
      </div>

      {/* Card 2 */}
      <div className="banner-card green">
        <div className="content">
          <p className="tag">Weekly Best Seller</p>
          <h2>
            Fresh Fruits <br /> <span>Healthy Juice</span>
          </h2>
          <button>Shop Now →</button>
        </div>
        <img src="/images/capsicum.png" alt="capsicum" />
      </div>

      {/* Card 3 */}
      <div className="banner-card pink">
        <div className="content">
          <span className="offer">Top Offer</span>
          <h2>
            Fresh Fruits <br /> <span>Healthy Juice</span>
          </h2>
          <button>Shop Now →</button>
        </div>
        <img src="/images/lychee.png" alt="lychee" />
      </div>
    </section>

    {/* 7. Deals */}
    <section className="deals-section">
      {/* Header */}
      <div className="deals-header">
        <h2>Weekly Best Deals</h2>

        <div className="timer">
          <div className="time-box">
            <h3>00</h3>
            <span>Days</span>
          </div>
          <div className="time-box">
            <h3>00</h3>
            <span>Days</span>
          </div>
          <div className="time-box">
            <h3>00</h3>
            <span>Days</span>
          </div>
          <div className="time-box">
            <h3>00</h3>
            <span>Days</span>
          </div>
        </div>
      </div>
     </section>

      {/* 8. Products */}
      <div className="deals-grid">
        {deals.map((item) => (
          <div className="deal-card" key={item.id}>
            
            <img src={item.image} alt={item.name} />

            <div className="deal-content">
              <div className="rating">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <span>(5.2k Reviews)</span>
              </div>

              <h3>{item.name}</h3>

              <div className="price">
                <span className="old">{item.oldPrice}</span>
                <span className="new">{item.price}</span>
              </div>

              <p className="shop">Shop Now →</p>
            </div>

          </div>
        ))}
      </div>

      {/* 9. Poster */}
      <section className="poster-section">
      <div className="veg-banner">
      
      {/* Left Content */}
      <div className="veg-text">
        <p className="organic">100% Organic Vegetable</p>

        <h3>Vegetable</h3>

        <h1>Fresh & Healthy</h1>

        <p className="desc">
          Get 50% Off on Selected Organic Items
        </p>

        <button className="d-btn">
          Show Now →
        </button>
      </div>

      {/* Right Image */}
      <div className="veg-image">
        <img src="/images/vegetables.png" alt="vegetables" />
      </div>

       </div>
      </section>

      {/* 10. Banner-2 */}
      <section className="section">
      <div className="container">

    {/* LEFT */}
    <div className="left-banner">
      <div className="text">
        <span className="cart">Top Offer</span>

        <h2>
          Fresh & Natural Healthy <br />
          Food <span>Special Offer</span>
        </h2>

        <button className="btn-orange">Shop Now →</button>
      </div>
    </div>

    {/* RIGHT */}
    <div className="right-banner">
      <img src="/images/banner-3.png" alt="banner" />
    </div>

         </div>
    </section>

    {/* 11. Clients Say */}
    <section className="testimonial">
      <img src="/images/map-bg.png" alt="map " className="map-bg"/>
      <img src="/images/fd-1.png" alt="map " className="fd-1"/>
      <img src="/images/fd-2.png" alt="map " className="fd-2"/>
      <img src="/images/fd-3.png" alt="map " className="fd-3"/>
      <img src="/images/fd-4.png" alt="map " className="fd-4"/>
      <img src="/images/fd-5.png" alt="map " className="fd-5"/>     
      <div className="client-details">
      <h2 className="clients-say">What Our Clients Say</h2>

      {/* Avatars */}
      <div className="avatars">
        <img src="/images/client-1.png" alt="user" />
        <img src="/images/client-2.png" alt="user" />
        <img src="/images/client-3.png" alt="user" className="active" />
        <img src="/images/client-4.png" alt="user" />
        <img src="/images/client-5.png" alt="user" />
      </div>

      {/* Text */}
      <p className="descript">
        “Distinctively unleash business technologies without backend metrics.
        Conveniently network distributed core competencies. Continually
        integrate backward-compatible information and backward-compatible”
      </p>

      {/* Name */}
      <h4 className="name">Rasmus Geisler</h4>

      {/* Stars */}
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>
     </div>
    </section>

    {/* 12. Banner-box */}
    <section className="fresh-organic">
     <div className="banner-box">
       <div className="banner">
           <img src="/images/banner-4.jpg" alt="banner" className="banner-img" />

           <div className="banner-text">
               <h2>Fresh & Organic Spice</h2>
               <div className="offer-box">
                 <span className="hot-tag">HOT</span>
                 <span className="off">30% Off</span>
               </div>
               <button className="shop-bn">
                 Shop Now →
              </button>
           </div>
       </div>
      </div>
      {/* ===== STATS SECTION ===== */}
      <div className="stats">

        <div className="stat-card">
          <div className="icon-bg">
            <FaBoxOpen />
          </div>
          <div>
            <h3>123k+</h3>
            <p>Total Products</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="icon-bg green">
            <FaThumbsUp />
          </div>
          <div>
            <h3>90M+</h3>
            <p>Happy Customers</p>
          </div>
        </div>
      </div>
      </section>

    {/* 13. Post */}
    <section className="blog-section">
      {/* TITLE */}
      {/* <img src="/images/frame-circle.svg" alt="" className="frame-svg" /> */}
      <div className="blog-text">
      <h2 className="blog-title">Browse Recent Post</h2>
      <p className="blog-subtitle">
        Interactively product distinctive paradigms whereas one-to-one 
        intellectual capital. resource sucking services.
      </p>
      <img src="/images/dal.png" alt="" className="dal-img" />
      <img src="/images/frame-circle.svg" alt="" className="frame-svg" />
      </div>
      {/* BLOG CARDS */}
      <div className="blog-container">
        {posts.map((post) => (
          <div className="blog-card" key={post.id}>
            <img src={post.image} alt="blog" />
            <div className="blog-content">
              <div className="meta">
                <span><FaTag /> {post.category}</span>
                <span><FaClock /> {post.date}</span>
              </div>
              <h3>{post.title}</h3>
              
              {/* BUTTON */}
              <button className="explore-btn">
                Explore More <span className="arrow">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
    </main>
  );
}

export default Home;