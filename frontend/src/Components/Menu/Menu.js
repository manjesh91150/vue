// import axios from 'axios';
// import React from 'react';
// import Slider from './Slider';
// import './Menu.css';
// import Dish from './Dish';
// import Spinner from '../layout/Spinner/Spinner';

// export class Menu extends React.Component {
// 	constructor() {
// 		super();
// 		this.state = {
// 			allCategory: [],
// 			categoryName: '',
// 			spinner: true,
// 			dish: false,
// 		};
// 		document.title = 'Menu';
// 	}
// 	componentDidMount() {
// 		axios.get('/api/category/all')
// 			.then((res) => {
// 				this.setState({ allCategory: res.data });
// 				this.setState({ categoryName: res.data[0].name });
// 				setTimeout(() => {
// 					this.setState({ spinner: false });
// 				}, 500);
// 			})
// 			.catch((err) => console.log(err));
// 	}
// 	Click(name) {
// 		this.setState({ categoryName: name });
// 	}

// 	render() {
// 		const { allCategory, categoryName, spinner } = this.state;
// 		return (
// 			<>
// 				{spinner ? (
// 					<Spinner />
// 				) : (
// 					<>
// 						<Slider />
// 						<div className="container-flex mx-5 my-5">
// 							<div className="row">
// 								<div className="text-center m-2">
// 									<h1>Food Category Menu</h1>
// 								</div>
// 								{allCategory.map((category) => (
// 									<div
// 										id="category"
// 										onClick={this.Click.bind(this, category.name)}
// 										className="col"
// 									>
// 										{category.name}
// 									</div>
// 								))}
// 								<Dish categoryName={categoryName} />
// 							</div>
// 						</div>
// 					</>
// 				)}
// 			</>
// 		);
// 	}
// }

// export default Menu;


import axios from 'axios';
import React from 'react';
import Slider from './Slider';
import './Menu.css';
import Dish from './Dish';
import Spinner from '../layout/Spinner/Spinner';

export class Menu extends React.Component {
	constructor() {
		super();
		this.state = {
			allCategory: [],
			spinner: true,
		};
		document.title = 'Menu';
	}

	componentDidMount() {
		axios
			.get('/api/category/all')
			.then((res) => {
				this.setState({ allCategory: res.data });
				setTimeout(() => {
					this.setState({ spinner: false });
				}, 500);
			})
			.catch((err) => console.log(err));
	}

	render() {
		const { allCategory, spinner } = this.state;

		return (
			<>
				{spinner ? (
					<Spinner />
				) : (
					<>
						<Slider />

						<div className="container my-5">
							<div className="text-center mb-4">
								<h1>Food Category Menu</h1>
							</div>

							{/* All categories with dishes */}
							{allCategory.map((category) => (
								<div key={category._id} className="mb-5">
									<h3 className="category-title text-center mb-3">
										{category.name}
									</h3>

									{/* Har category ka menu yahin show hoga */}
									<Dish categoryName={category.name} />
								</div>
							))}
						</div>
					</>
				)}
			</>
		);
	}
}

export default Menu;
