import React from 'react';
import Spinner from '../layout/Spinner/Spinner';
import about from '../Image/about.jpg';
import panir from '../Image/panir.jpg';
import papa from '../Image/papa.jpeg';
import invest from '../Image/invest.jpg';
import Maa from '../Image/Maa.jpeg';
import Manjesh from '../Image/Manjesh.jpg';

export class AboutUs extends React.Component {
	constructor() {
		super();
		this.state = {
			loading: true,
		};
		document.title = 'About Us';
	}
	
	componentDidMount() {
		setTimeout(() => {
			this.setState({ loading: false });
		}, 1500);
	}
	
	render() {
		const { loading } = this.state;
		
		// Responsive styles
		const styles = {
			container: {
				maxWidth: '100%',
				overflow: 'hidden',
				fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
				lineHeight: 1.6,
				color: '#333',
			},
			heroSection: {
				display: 'flex',
				flexDirection: 'row',
				flexWrap: 'wrap',
				minHeight: '80vh',
				alignItems: 'center',
				justifyContent: 'space-between',
				padding: '2rem 5%',
				background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
			},
			heroImage: {
				flex: '1 1 45%',
				minWidth: '300px',
				padding: '1rem',
			},
			imgStyle: {
				width: '100%',
				height: 'auto',
				borderRadius: '20px',
				boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
				transform: 'translateY(0)',
				transition: 'transform 0.3s ease',
				':hover': {
					transform: 'translateY(-10px)',
				},
			},
			heroContent: {
				flex: '1 1 45%',
				minWidth: '300px',
				padding: '2rem',
			},
			subheading: {
				color: '#e63946',
				fontSize: '1rem',
				fontWeight: '600',
				letterSpacing: '2px',
				textTransform: 'uppercase',
				marginBottom: '0.5rem',
			},
			heading: {
				fontSize: 'clamp(2rem, 5vw, 3.5rem)',
				fontWeight: '800',
				color: '#1d3557',
				marginBottom: '1.5rem',
				lineHeight: 1.2,
			},
			paragraph: {
				fontSize: 'clamp(1rem, 2vw, 1.1rem)',
				color: '#495057',
				marginBottom: '2rem',
			},
			specialRecipe: {
				marginTop: '3rem',
			},
			recipeTitle: {
				fontSize: '1.8rem',
				fontWeight: '700',
				color: '#1d3557',
				marginBottom: '1.5rem',
			},
			recipeGrid: {
				display: 'grid',
				gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
				gap: '1.5rem',
				marginTop: '1rem',
			},
			recipeCard: {
				textAlign: 'center',
				transition: 'all 0.3s ease',
				':hover': {
					transform: 'translateY(-10px)',
				},
			},
			recipeImage: {
				width: '100%',
				height: '180px',
				objectFit: 'cover',
				borderRadius: '12px',
				marginBottom: '0.75rem',
				boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
			},
			recipeName: {
				fontWeight: '600',
				color: '#2d3748',
				fontSize: '1.1rem',
			},
			teamSection: {
				padding: '5rem 5%',
				background: '#f8f9fa',
			},
			teamHeader: {
				textAlign: 'center',
				marginBottom: '4rem',
			},
			teamTitle: {
				fontSize: 'clamp(2rem, 4vw, 3rem)',
				fontWeight: '800',
				color: '#1d3557',
				marginBottom: '1rem',
			},
			teamSubtitle: {
				fontSize: '1.1rem',
				color: '#6c757d',
				maxWidth: '600px',
				margin: '0 auto',
			},
			teamGrid: {
				display: 'grid',
				gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
				gap: '2.5rem',
				marginTop: '3rem',
			},
			teamCard: {
				background: 'white',
				borderRadius: '20px',
				padding: '2rem',
				textAlign: 'center',
				boxShadow: '0 15px 30px rgba(0,0,0,0.08)',
				transition: 'all 0.3s ease',
				':hover': {
					transform: 'translateY(-15px)',
					boxShadow: '0 25px 50px rgba(0,0,0,0.12)',
				},
			},
			teamImage: {
				width: '150px',
				height: '150px',
				objectFit: 'cover',
				borderRadius: '50%',
				margin: '0 auto 1.5rem',
				border: '5px solid #f0f0f0',
				boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
			},
			teamName: {
				fontSize: '1.4rem',
				fontWeight: '700',
				color: '#1d3557',
				marginBottom: '0.5rem',
			},
			teamRole: {
				color: '#e63946',
				fontWeight: '600',
				fontSize: '1rem',
				letterSpacing: '1px',
			},
			missionSection: {
				padding: '5rem 5%',
				background: 'linear-gradient(135deg, #1d3557 0%, #457b9d 100%)',
				color: 'white',
				textAlign: 'center',
			},
			missionTitle: {
				fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
				fontWeight: '700',
				marginBottom: '2rem',
			},
			missionContent: {
				maxWidth: '800px',
				margin: '0 auto',
				fontSize: '1.1rem',
				lineHeight: 1.8,
			},
			statsSection: {
				padding: '4rem 5%',
				background: '#f1faee',
			},
			statsGrid: {
				display: 'grid',
				gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
				gap: '2rem',
				textAlign: 'center',
			},
			statItem: {
				padding: '2rem',
			},
			statNumber: {
				fontSize: '2.5rem',
				fontWeight: '800',
				color: '#e63946',
				marginBottom: '0.5rem',
			},
			statLabel: {
				fontSize: '1.1rem',
				color: '#1d3557',
				fontWeight: '600',
			},
			// Media queries for responsive design
			mediaQueries: {
				small: '@media (max-width: 768px)',
				medium: '@media (max-width: 1024px)',
			},
		};

		return (
			<div style={styles.container}>
				{loading ? (
					<Spinner />
				) : (
					<>
						{/* Hero Section */}
						<section style={styles.heroSection}>
							<div style={styles.heroImage}>
								<img 
									src={about} 
									alt="ForkifyRestaurant" 
									style={styles.imgStyle}
								/>
							</div>
							<div style={styles.heroContent}>
								<span style={styles.subheading}>About Us</span>
								<h1 style={styles.heading}>Welcome to Forkify</h1>
								<p style={styles.paragraph}>
									Forkify was born from a passion for authentic, 
									flavor-packed cuisine that brings people together. 
									Our journey began in a small family kitchen and has 
									evolved into a culinary destination where traditional 
									recipes meet modern dining experiences.
								</p>
								<p style={styles.paragraph}>
									We believe in using only the freshest ingredients, 
									sourced locally whenever possible. Each dish is crafted 
									with love and attention to detail, ensuring every bite 
									is a memorable experience.
								</p>
							</div>
						</section>

						{/* Stats Section */}
						<section style={styles.statsSection}>
							<div style={styles.statsGrid}>
								<div style={styles.statItem}>
									<div style={styles.statNumber}>10+</div>
									<div style={styles.statLabel}>Years Experience</div>
								</div>
								<div style={styles.statItem}>
									<div style={styles.statNumber}>500+</div>
									<div style={styles.statLabel}>Happy Customers Daily</div>
								</div>
								<div style={styles.statItem}>
									<div style={styles.statNumber}>50+</div>
									<div style={styles.statLabel}>Menu Items</div>
								</div>
								<div style={styles.statItem}>
									<div style={styles.statNumber}>15+</div>
									<div style={styles.statLabel}>Awards Won</div>
								</div>
							</div>
						</section>

						{/* Special Recipes Section */}
						<section style={{...styles.heroSection, background: 'white'}}>
							<div style={{...styles.heroContent, order: 1}}>
								<h2 style={styles.recipeTitle}>Our Signature Dishes</h2>
								<p style={styles.paragraph}>
									Each dish in our menu tells a story. From family recipes 
									passed down through generations to innovative culinary 
									creations, we take pride in every plate we serve.
								</p>
								<div style={styles.recipeGrid}>
									<div style={styles.recipeCard}>
										<img 
											src="https://www.teaforturmeric.com/wp-content/uploads/2020/11/Pakistani-Chicken-Biryani-2-e1608874346462.jpg" 
											alt="Chicken Biryani" 
											style={styles.recipeImage}
										/>
										<h6 style={styles.recipeName}>Chicken Biryani</h6>
									</div>
									<div style={styles.recipeCard}>
										<img 
											src="https://www.acouplecooks.com/wp-content/uploads/2022/04/Greek-Pizza-with-Feta-009.jpg" 
											alt="Pizza" 
											style={styles.recipeImage}
										/>
										<h6 style={styles.recipeName}>Artisan Pizza</h6>
									</div>
									<div style={styles.recipeCard}>
										<img 
											src={panir} 
											alt="Paneer Tikka" 
											style={styles.recipeImage}
										/>
										<h6 style={styles.recipeName}>Paneer Tikka</h6>
									</div>
								</div>
							</div>
							<div style={{...styles.heroImage, order: 2}}>
								<img 
									src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
									alt="Our Kitchen" 
									style={styles.imgStyle}
								/>
							</div>
						</section>

						{/* Mission Section */}
						<section style={styles.missionSection}>
							<h2 style={styles.missionTitle}>Our Mission</h2>
							<div style={styles.missionContent}>
								To create exceptional dining experiences by combining 
								traditional culinary artistry with modern innovation. 
								We strive to bring joy to every customer through food 
								that not only satisfies hunger but also warms the soul.
							</div>
						</section>

						{/* Team Section */}
						<section style={styles.teamSection}>
							<div style={styles.teamHeader}>
								<h2 style={styles.teamTitle}>Meet Our Team</h2>
								<p style={styles.teamSubtitle}>
									The passionate individuals who make Forkifyspecial
								</p>
							</div>
							<div style={styles.teamGrid}>
								<div style={styles.teamCard}>
									<img 
										src={papa} 
										alt="Hridyanand Shah" 
										style={styles.teamImage}
									/>
									<h4 style={styles.teamName}>Hridyanand Shah</h4>
									<p style={styles.teamRole}>Founder & CEO</p>
								</div>
								<div style={styles.teamCard}>
									<img 
										src={Maa} 
										alt="Saroj Devi" 
										style={styles.teamImage}
									/>
									<h4 style={styles.teamName}>Saroj Devi</h4>
									<p style={styles.teamRole}>Culinary Director</p>
								</div>
								<div style={styles.teamCard}>
									<img 
										src={Manjesh} 
										alt="Manjesh Shah" 
										style={styles.teamImage}
									/>
									<h4 style={styles.teamName}>Manjesh Shah</h4>
									<p style={styles.teamRole}>Technology Head</p>
								</div>
								<div style={styles.teamCard}>
									<img 
										src={invest} 
										alt="Sikandar Gupta" 
										style={styles.teamImage}
									/>
									<h4 style={styles.teamName}>Sikandar Gupta</h4>
									<p style={styles.teamRole}>Managing Director</p>
								</div>
							</div>
						</section>

						{/* Values Section */}
						<section style={{...styles.missionSection, background: 'linear-gradient(135deg, #e63946 0%, #f4a261 100%)'}}>
							<h2 style={styles.missionTitle}>Our Values</h2>
							<div style={styles.missionContent}>
								<strong>Quality:</strong> We never compromise on the quality of our ingredients.<br />
								<strong>Authenticity:</strong> Staying true to traditional cooking methods.<br />
								<strong>Innovation:</strong> Constantly evolving our menu with creative twists.<br />
								<strong>Community:</strong> Building relationships with our customers and suppliers.
							</div>
						</section>
					</>
				)}
			</div>
		);
	}
}

export default AboutUs;