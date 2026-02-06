import React from 'react';
import './Landing.css';
import LandingImage from '../../Image/landingImage.jpg';
import Biryani from '../../Image/Biryani.jpg';
import momos from '../../Image/momos.jpg';
import { Link } from 'react-router-dom';

export class Landing extends React.Component {
	constructor() {
		super();
		this.state = {
			landImg: LandingImage,
		};

	}

	render() {
		return (
			<div className="landing-container">
				{/* Hero Section */}
				<section className="hero-section">
					<div className="hero-background">
						<img
							src={this.state.landImg}
							className="hero-image"
							alt="Delicious Food"
						/>
						<div className="hero-overlay"></div>
					</div>
					<div className="hero-content">
						<div className="hero-text-container">
							<h1 className="hero-title">
								Get Your
								<br />
								<span className="highlight">Food Now</span>
							</h1>
							<p className="hero-subtitle">
								Fresh, delicious meals delivered to your doorstep in minutes
							</p>
							<Link to="Menu" className="hero-button-link">
								<button className="hero-button">
									Order Now
									<svg className="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 12h14"></path>
									</svg>
								</button>
							</Link>
						</div>
					</div>
				</section>

				{/* Special Dishes Section */}
				<section className="special-dishes-section">
					<div className="container">
						<div className="section-header">
							<h2 className="section-title">Our Special Dishes</h2>
							<p className="section-subtitle">Handpicked favorites that customers love</p>
						</div>

						<div className="dishes-grid">
							{/* Biryani Card */}
							<div className="dish-card">
								<div className="dish-content">
									<div className="dish-info">
										<div className="dish-header">
											<h3 className="dish-title">Hyderabadi Biryani</h3>
											<span className="dish-badge">Best Seller</span>
										</div>
										<p className="dish-description">
											Serving deliciousness for over a decade, Biryanis and More has
											struck a chord with gourmets across the world. Based in
											Goarkhpur, our biryani is cooked with authentic spices and
											premium basmati rice.
										</p>
										<div className="dish-footer">
											<div className="dish-price">
												<span className="price-current">₹150</span>
												<span className="price-original">₹180</span>
											</div>
											<button className="add-to-cart-btn">
												Add to Cart
											</button>
										</div>
									</div>
									<div className="dish-image-container">
										<img src={Biryani} alt="Hyderabadi Biryani" className="dish-image" />
										<div className="dish-rating">
											<svg className="star-icon" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
												<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
											</svg>
											<span>4.8 (1200+)</span>
										</div>
									</div>
								</div>
							</div>

							{/* Momos Card */}
							<div className="dish-card reverse">
								<div className="dish-content">
									<div className="dish-info">
										<div className="dish-header">
											<h3 className="dish-title">Spicy Momos</h3>
											<span className="dish-badge">Vegetarian</span>
										</div>
										<p className="dish-description">
											Making way for a hearty meal is Spicy Momo Restaurant in Gorakhpur.
											This place is synonymous with delicious food that can satiate all
											food cravings. Steamed to perfection with our secret spicy sauce.
										</p>
										<div className="dish-footer">
											<div className="dish-price">
												<span className="price-current">₹75</span>
												<span className="price-original">₹90</span>
											</div>
											<button className="add-to-cart-btn">
												Add to Cart
											</button>
										</div>
									</div>
									<div className="dish-image-container">
										<img src={momos} alt="Spicy Momos" className="dish-image" />
										<div className="dish-rating">
											<svg className="star-icon" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
												<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
											</svg>
											<span>4.5 (850+)</span>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="view-all-container">
							<Link to="Menu" className="view-all-button">
								View Full Menu
								<svg className="button-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
								</svg>
							</Link>
						</div>
					</div>
				</section>

				{/* Features Section */}
				<section className="features-section">
					<div className="container">
						<div className="features-grid">
							<div className="feature-card">
								<div className="feature-icon">
									<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
									</svg>
								</div>
								<h3>Fast Delivery</h3>
								<p>Get your food delivered in under 30 minutes</p>
							</div>
							<div className="feature-card">
								<div className="feature-icon">
									<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
									</svg>
								</div>
								<h3>Fresh & Safe</h3>
								<p>100% hygienic food prepared with care</p>
							</div>
							<div className="feature-card">
								<div className="feature-icon">
									<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
									</svg>
								</div>
								<h3>Best Quality</h3>
								<p>Premium ingredients for the best taste</p>
							</div>
						</div>
					</div>
				</section>
			</div>
		);
	}
}

export default Landing;