import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  FaArrowRight,
  FaCheckCircle,
  FaCookieBite,
  FaLock,
  FaShieldAlt,
  FaUserCircle,
} from 'react-icons/fa';

const Hero = () => {
  const { userInfo } = useSelector((state) => state.auth);

  if (userInfo) {
    return (
      <section className='dashboard-shell'>
        <Container>
          <div className='dashboard-welcome'>
            <div>
              <span className='eyebrow'>
                <FaCheckCircle /> Signed in securely
              </span>
              <h1>
                Welcome to your dashboard,
                <span>{userInfo.name}.</span>
              </h1>
              <p>
                Your account is ready. Manage your profile and keep your
                information up to date from one secure place.
              </p>
              <Button as={Link} to='/profile' className='primary-action'>
                Manage profile <FaArrowRight />
              </Button>
            </div>
            <div className='welcome-orb' aria-hidden='true'>
              <span>{userInfo.name.charAt(0).toUpperCase()}</span>
            </div>
          </div>

          <div className='dashboard-grid'>
            <article className='account-card'>
              <div className='card-icon purple'>
                <FaUserCircle />
              </div>
              <span className='card-kicker'>Your account</span>
              <h2>{userInfo.name}</h2>
              <p>{userInfo.email}</p>
              <div className='status-row'>
                <span className='status-dot'></span>
                Account active
              </div>
            </article>

            <article className='feature-card'>
              <div className='card-icon blue'>
                <FaShieldAlt />
              </div>
              <h3>Protected session</h3>
              <p>Your identity is verified and your dashboard is protected.</p>
            </article>

            <article className='feature-card'>
              <div className='card-icon green'>
                <FaCookieBite />
              </div>
              <h3>Secure cookies</h3>
              <p>Your authentication token is stored in an HTTP-only cookie.</p>
            </article>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className='landing-hero'>
      <Container>
        <div className='landing-grid'>
          <div className='landing-copy'>
            <span className='eyebrow'>
              <FaLock /> Authentication made simple
            </span>
            <h1>
              A secure place for your <span>digital identity.</span>
            </h1>
            <p>
              Create your account, sign in safely, and manage your profile with
              a modern authentication experience built on the MERN stack.
            </p>
            <div className='hero-actions'>
              <Button as={Link} to='/register' className='primary-action'>
                Get started <FaArrowRight />
              </Button>
              <Button as={Link} to='/login' className='secondary-action'>
                Sign in
              </Button>
            </div>
            <div className='trust-row'>
              <span>
                <FaCheckCircle /> HTTP-only cookies
              </span>
              <span>
                <FaCheckCircle /> Encrypted passwords
              </span>
              <span>
                <FaCheckCircle /> Protected routes
              </span>
            </div>
          </div>
          <div className='security-visual' aria-hidden='true'>
            <div className='visual-glow'></div>
            <div className='security-panel'>
              <div className='panel-top'>
                <span className='mini-logo'>M</span>
                <span className='live-pill'>Secure</span>
              </div>
              <div className='shield-ring'>
                <FaShieldAlt />
              </div>
              <h2>Identity protected</h2>
              <p>Enterprise-grade authentication patterns, ready to use.</p>
              <div className='security-line'>
                <span>Session security</span>
                <strong>Active</strong>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
