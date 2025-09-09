import React from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";
import Footer from "../Footer/Footer";
import Background from "../Background/Background";
import elementsImg from "../../assets/elements.jpg";
import carbonaraImg from "../../assets/carbonara.jpg";
import mushroomRisottoImg from "../../assets/mushroom-risotto.jpg";
import avocadoPestoImg from "../../assets/Avocado_Pesto.jpg";
import chefImg from "../../assets/chef.png";

function HomePage() {
  return (
    <>
      <Background />
      <div className="homepage">
        <header>
          <h1>
            <img src={chefImg} alt="Chef" className="chef-logo" />
            CheF
          </h1>
          <p>Where Recipes Meet Love ❤️</p>
        </header>

        <section>
          <div className="welcome-content">
            <img src={elementsImg} alt="Cooking Elements" className="elements-image" />
            <div className="welcome-text">
              <h2>Welcome to CheF</h2>
              <p>
                At <b>CheF</b>, cooking is more than just food – it's an expression of love.  
                Every recipe we share is crafted with passion, care, and the goal to amaze your taste buds.  
              </p>
              <p>
                From traditional classics to creative fusions, our dishes carry the warmth of home 
                and the excitement of discovery.
              </p>
              <Link to="/dishes" className="highlight">Explore Recipes</Link>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="features">
          <h2>Why Cook with CheF?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <i className="fa-solid fa-heart"></i>
              <h3>Made with Love</h3>
              <p>Every dish is carefully crafted to bring joy to your table.</p>
            </div>
            <div className="feature-card">
              <i className="fa-solid fa-utensils"></i>
              <h3>Easy Recipes</h3>
              <p>Step-by-step guides make cooking fun and stress-free.</p>
            </div>
            <div className="feature-card">
              <i className="fa-solid fa-globe"></i>
              <h3>World Flavors</h3>
              <p>Discover dishes from across cultures, right in your kitchen.</p>
            </div>
          </div>
        </section>

        {/* Featured Recipes */}
        <section className="featured-recipes">
          <h2>Featured Recipes 🍲</h2>
          <div className="recipes-grid">
            <Link to="/recipe/1" className="recipe-card">
              <img src={carbonaraImg} alt="Spaghetti Carbonara" />
              <h3>Spaghetti Carbonara</h3>
              <p>A quick Italian classic with a flavorful twist.</p>
            </Link>
            <Link to="/recipe/3" className="recipe-card">
              <img src={avocadoPestoImg} alt="Avocado Pesto Pasta" />
              <h3>Avocado Pesto Pasta</h3>
              <p>Fresh, healthy, and packed with nutrients.</p>
            </Link>
            <Link to="/recipe/5" className="recipe-card">
              <img src={mushroomRisottoImg} alt="Mushroom Risotto" />
              <h3>Mushroom Risotto</h3>
              <p>Creamy, rich, and every comfort food lover's dream.</p>
            </Link>
          </div>
          <Link to="/dishes" className="highlight">See More Recipes</Link>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
