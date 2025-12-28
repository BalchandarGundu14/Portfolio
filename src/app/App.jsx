import React, { useState, useRef } from 'react';

// import components
import DownloadButton from '../common/components/DownloadButton/DownloadButton';
import IconButton from '../common/components/IconButton/IconButton';
import cv from '../assets/files/Balchandar_Fresher_FrontendDev_Resume.pdf';

// import icons
import { FaReact } from "react-icons/fa";
import { AiFillGithub, AiFillLinkedin, AiFillHtml5,AiOutlineEye } from "react-icons/ai";
import { BiLogoGmail, BiLogoCss3, BiLogoJavascript, BiLogoJava, BiLogoTailwindCss, BiLogoGithub, BiLogoGit, BiLogoBootstrap } from "react-icons/bi";
import { BsPuzzle } from "react-icons/bs";
import { FaMobileAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { SiOracle, SiReactrouter } from "react-icons/si";

//import images
import MovieExplorerImage from '../assets/images/MovieExplorerImage.png';
import MovieExplorerVideo from '../assets/images/MovieExplorerVideo.mp4';
import BuySmartImage from '../assets/images/BuySmartImage.png'
import BuySmartVideo from '../assets/images/BuySmartVideo.mp4'
import WeatherFinder1 from '../assets/images/WeatherFinder1.png';
import WeatherFinderVideo from '../assets/images/WeatherFinderVideo.mp4'
import PixabayImageSearch1 from '../assets/images/PixabayImageSearch1.png';
import PixabayImageSearchVideo from '../assets/images/PixabayImageSearchVideo.mp4'
import chandu from '../assets/images/chandu.png';

// import style
import style from './App.module.css';

const skills = [
	{
		name: 'HTML 5',
		icon: <AiFillHtml5 size="25px" color="white" />,
		cssName: "html"
	},
	{
		name: 'CSS 3',
		icon: <BiLogoCss3 size="25px" color="white" />,
		cssName: "css"
	},
	{
		name: 'Java Script',
		icon: <BiLogoJavascript size="25px" color="white" />,
		cssName: "java-script"
	},
	{
		name: 'React',
		icon: <FaReact size="25px" color="white" />,
		cssName: "react"
	},
	{
		name: 'React Router',
		icon: <SiReactrouter size="25px" color="white" />,
		cssName: "reactrouter"
	},
	{
		name: 'Tailwind CSS',
		icon: <BiLogoTailwindCss size="25px" color="white" />,
		cssName: "tailwindcss"
	},
	{
		name: 'Bootstrap',
		icon: <BiLogoBootstrap size="25px" color="white" />,
		cssName: "bootstrap"
	},
	{
		name: 'java',
		icon: <BiLogoJava size="25px" color="white" />,
		cssName: "java"
	},
	{
		name: 'Oracle SQL',
		icon: <SiOracle size="25px" color="white" />,
		cssName: "sql"
	},
	{
		name: 'Git',
		icon: <BiLogoGit size="25px" color="white" />,
		cssName: "git"
	},
	{
		name: 'Git Hub',
		icon: <BiLogoGithub size="25px" color="white" />,
		cssName: "git-hub"
	},
	{
		name: 'Responsive Design',
		icon: <FaMobileAlt size="25px" color="white" />,
		cssName: "responsive"
	},
	{
		name: 'Problem Solving',
		icon: <BsPuzzle size="25px" color="white" />,
		cssName: "problem-solving"
	}
];

const projects = [
	{
		name: 'Movie Explorer',
		link:'https://movie-explorer-app-tawny.vercel.app/',
		github: 'https://github.com/BalchandarGundu14/movie-app',
		description: 'The Movie App displays movie titles and descriptions and allows users to watch trailers of their favorite movies. It provides a clean and easy-to-use interface for a smooth movie browsing experience.',
		image: MovieExplorerImage,
		video: MovieExplorerVideo
	},
	{
		name: `BuySmart`,
		link:'https://buy-smart-ecommerce-application.vercel.app/',
		github: 'https://github.com/BalchandarGundu14/BuySmart-EcommerceApplication',
		description: "BuySmart is a secure e-commerce app designed for seamless product browsing, cart management, and order placement with support for multiple payment options.",
		image:BuySmartImage,
		video: BuySmartVideo
	},
	{
		name: `Weather Finder`,
		link:'https://weather-search-app-ruddy.vercel.app/',
		github: 'https://github.com/BalchandarGundu14/Weather-Search-app',
		description: "The Weather Search App allows users to check the current weather of any city. It displays details like temperature, weather condition, and location in a simple and easy-to-use interface.",
		image: WeatherFinder1,
		video: WeatherFinderVideo
	},
	{
		name: 'Pixabay Image Search',
		link:'https://image-search-ten-alpha.vercel.app/',
		github: 'https://github.com/BalchandarGundu14/Search-Images',
		description: 'The Pixabay Image Search App allows users to search and view high-quality images by entering keywords. It provides a clean, responsive interface for easy and fast image browsing.',
		image: PixabayImageSearch1,
		video: PixabayImageSearchVideo
	}
]

function App() {
	const form = useRef();
	const [menu, setMenu] = useState(false);

	return (
		<div className={style.app}>
			{/* Navbar */}
			<div className={style.nav}>
				<h5>balchandar gundu</h5>
				<ul>
					<li><a href="#Home">Home</a></li>
					<li><a href="#About">About</a></li>
					<li><a href="#Projects">Projects</a></li>
				</ul>
				<div className={style["menu-icon"]}>
					<input id='checkbox' className={style["checkbox2"]} type="checkbox" />
					<label className={`${style.toggle} ${style.toggle2}`} for="checkbox" onClick={() => setMenu(!menu)}>
						<div className={`${style.bars} ${style.bar4}`}></div>
						<div className={`${style.bars} ${style.bar5}`}></div>
						<div className={`${style.bars} ${style.bar6}`}></div>
					</label>
				</div>
			</div>
			{
				menu === true &&
				<ul className={style.menu}>
					<li><a href="#Home">Home</a></li>
					<li><a href="#About">About</a></li>
					<li><a href="#Projects">Projects</a></li>
				</ul>
			}

			{/* Home */}
			<div id='Home' className={style.home}>
				<div className={style["home-content"]}>
					<img src={chandu} alt="Balchandar" className={style.profileImg} />
    <h1>Balchandar Gundu</h1>

    <div className={style["contact-info"]}>
		<FaLocationDot className={style.locationIcon} />
    	<p> Medak, Hyderabad, Telangana</p>
	</div>

    <p>
        A passionate frontend developer who enjoys turning ideas into elegant, interactive user interfaces.
		Focused on clarity, consistency, and responsive design.
		Committed to delivering smooth and engaging user experiences.
    </p>

    <a href={cv} download="Balchandar_resume" target="_blank" rel="noopener noreferrer">
        <DownloadButton>Download Resume</DownloadButton>
    </a>
</div>
				<div className={style["contact-nav"]}>
					<a className={style.github} target="_blank" href='https://github.com/balchandargundu14' >
						<AiFillGithub size="30px" color='black' />
					</a>
					<a className={style.linkedin} target="_blank" href='https://www.linkedin.com/in/balchandar-gundu/' >
						<AiFillLinkedin size="30px" color='black' />
					</a>
					<a className={style.gmail} href="https://mail.google.com/mail/?view=cm&fs=1&to=gchandu1522@gmail.com&su=SendMail&body=Description" target="_blank" rel="noopener noreferrer">
						<BiLogoGmail size="30px" color="black" />
					</a>
				</div>
			</div>
			{/* About */}
			<div id='About' className={style.about}>
				<div className={style.container}>
					<h2 className={style.title}>About</h2>
					<p>Here you will find more information about me, what I do, and my current skills mostly in terms of programming and technology</p>
					<div className={style["about-content"]}>
						<div className={style["about-info"]}>
							<h3>Get to know me!</h3>
							<p>
								I'm Balchandar, a <span>Frontend Web Developer</span> building the Front-end of Web Applications. Check out some of my work in the <span>Projects</span> section. <br /> <br />
								I love sharing the things I’ve learned in <span>Web Development</span>. You can check out my <a href="https://github.com/BalchandarGundu14" target="_blank">GitHub</a> to explore my projects and contributions related to Web Development. <br /><br />I’m always open to exciting <span>job opportunities</span> where I can contribute, learn, and grow. If you find a role that matches my skills and interests, feel free to <span>reach out</span> to me.
							</p>
						</div>
						<div className={style["my-skill"]}>
							<h3>My Skills</h3>
							<div className={style.skills}>
								{
									skills.map((skill, index) => {
										return <div key={`skill${index}`} className={`${style.skill} ${style[skill.cssName]}`}>
											<div className={style["skill-name"]}>{skill.name}</div>
											<div className={style["skill-icon"]}>{skill.icon}</div>
										</div>
									})
								}
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Projects */}
			<div id='Projects' className={style.projects}>
				<div className={style.container}>
					<h2 className={style.title}>Projects</h2>
					<p>Here you’ll find a collection of personal projects I’ve built to sharpen my skills and explore new ideas.</p>
					<div className={style["projects-list"]}>
						{
							projects.map((project, index) => {
								return <div key={`project${index}`} className={style.project}>
									<div className={style["project-grid"]}>
  										<div className={style["project-image"]}>
  <img
    src={project.image}
    alt={project.name}
    className={style["default-image"]}
  />

  <video
    src={project.video}
    className={style["hover-video"]}
    muted
    loop
    autoPlay
    playsInline
  />
</div>


									</div>
									<div className={style["project-info"]}>
										<h3>{project.name}</h3>
										<p>{project.description}</p>
										<div className={style["project-buttons"]}>
											<IconButton
												width="170px"
												height="50px"
												backgroundColor="black"
												color="white"
												link={project.link}
												icon={<AiOutlineEye size="25px" color='white' />}
											>
												Live Demo
											</IconButton>
											<IconButton
												width="100px"
												height="50px"
												backgroundColor="black"
												color="white"
												link={project.github}
												icon={<AiFillGithub size="25px" color='white' />}
											>
												Github
											</IconButton>
										</div>
									</div>
								</div>
							})
						}
					</div>
				</div>
			</div>

			{/* footer */}
			<hr />
			<div className={style.footer}>
				<div className={style.container}>
					<div className={style["footer-info"]}>
						<div>
							<h3>balchandar gundu</h3>
							<p>A Frontend Developer passionate about building clean, user-friendly interfaces</p>
						</div>
						<div className={style.social}>
							<h3>Contact Me!</h3>
							<div className="">
								<a className={style.github} target="_blank" href='https://github.com/balchandargundu14' >
									<AiFillGithub size="30px" color='black' />
								</a>
								<a className={style.linkedin} target="_blank" href='https://www.linkedin.com/in/balchandar-gundu/' >
									<AiFillLinkedin size="30px" color='black' />
								</a>
								<a className={style.gmail} href="https://mail.google.com/mail/?view=cm&fs=1&to=gchandu1522@gmail.com&su=SendMail&body=Description" target="_blank" rel="noopener noreferrer">
									<BiLogoGmail size="30px" color="black" />
								</a>
							</div>
						</div>
					</div>
	
					<div className={style["copy-right"]}>
						Developed by <span>Balchandar Gundu</span>
					</div>
				</div>
			</div>
		</div>
	);
}

export default App;