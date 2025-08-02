import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const Footer: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  const socialLinks = [
    {
      href: 'https://www.linkedin.com/in/gauravkumar-aws',
      icon: 'fab fa-linkedin-in',
      label: 'LinkedIn'
    },
    {
      href: 'https://github.com/gaurav2003aws',
      icon: 'fab fa-github',
      label: 'GitHub'
    },
    {
      href: 'https://www.instagram.com/mr_speedy_2003/',
      icon: 'fab fa-instagram',
      label: 'Instagram'
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <div className="social-links mb-4">
              {socialLinks.map((link) => (
                <a 
                  key={link.label}
                  href={link.href} 
                  className="social-icon" 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
            
            <div className="mb-3">
              <button 
                className="theme-toggle" 
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                <i className={`fas ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`}></i>
              </button>
            </div>
            
            <p className="mb-0">&copy; 2025 Gaurav Kumar. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
