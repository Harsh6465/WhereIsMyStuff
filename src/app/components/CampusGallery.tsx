import { motion } from 'motion/react';
import { useState } from 'react';
import './CampusGallery.css';

interface CampusCard {
  id: number;
  title: string;
  description: string;
  delay: number;
  icon: React.ReactNode;
}

// SVG Building Icons - No External Images Needed!
const BuildingIcon1 = () => (
  <svg viewBox="0 0 200 260" className="building-svg">
    {/* Red Academic Building */}
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ff6b6b', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#d63031', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect x="20" y="80" width="160" height="180" fill="url(#grad1)" rx="8" />
    <rect x="40" y="100" width="30" height="30" fill="#fff9e6" />
    <rect x="85" y="100" width="30" height="30" fill="#fff9e6" />
    <rect x="130" y="100" width="30" height="30" fill="#fff9e6" />
    <rect x="40" y="145" width="30" height="30" fill="#fff9e6" />
    <rect x="85" y="145" width="30" height="30" fill="#fff9e6" />
    <rect x="130" y="145" width="30" height="30" fill="#fff9e6" />
    <rect x="40" y="190" width="30" height="30" fill="#fff9e6" />
    <rect x="85" y="190" width="30" height="30" fill="#fff9e6" />
    <rect x="130" y="190" width="30" height="30" fill="#fff9e6" />
    <polygon points="100,50 20,80 180,80" fill="#b71c1c" />
  </svg>
);

const BuildingIcon2 = () => (
  <svg viewBox="0 0 200 260" className="building-svg">
    {/* White Modern Building */}
    <defs>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ecf0f1', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#bdc3c7', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect x="15" y="90" width="170" height="170" fill="url(#grad2)" rx="8" />
    <rect x="15" y="90" width="170" height="170" fill="none" stroke="#2c3e50" strokeWidth="2" rx="8" />
    <rect x="35" y="110" width="25" height="25" fill="#3498db" />
    <rect x="70" y="110" width="25" height="25" fill="#3498db" />
    <rect x="105" y="110" width="25" height="25" fill="#3498db" />
    <rect x="140" y="110" width="25" height="25" fill="#3498db" />
    <rect x="35" y="150" width="25" height="25" fill="#3498db" />
    <rect x="70" y="150" width="25" height="25" fill="#3498db" />
    <rect x="105" y="150" width="25" height="25" fill="#3498db" />
    <rect x="140" y="150" width="25" height="25" fill="#3498db" />
    <rect x="35" y="190" width="25" height="25" fill="#3498db" />
    <rect x="70" y="190" width="25" height="25" fill="#3498db" />
    <rect x="105" y="190" width="25" height="25" fill="#3498db" />
    <rect x="140" y="190" width="25" height="25" fill="#3498db" />
    <polygon points="100,70 20,90 180,90" fill="#34495e" />
  </svg>
);

const BuildingIcon3 = () => (
  <svg viewBox="0 0 200 260" className="building-svg">
    {/* Colorful Multi-Building */}
    <defs>
      <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#f39c12', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#e67e22', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#e74c3c', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#c0392b', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#9b59b6', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#8e44ad', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect x="20" y="100" width="50" height="150" fill="url(#grad3)" rx="4" />
    <rect x="80" y="80" width="50" height="170" fill="url(#grad4)" rx="4" />
    <rect x="140" y="110" width="40" height="140" fill="url(#grad5)" rx="4" />
    <rect x="30" y="120" width="12" height="12" fill="#fff" />
    <rect x="50" y="120" width="12" height="12" fill="#fff" />
    <rect x="30" y="145" width="12" height="12" fill="#fff" />
    <rect x="50" y="145" width="12" height="12" fill="#fff" />
    <rect x="90" y="100" width="12" height="12" fill="#fff" />
    <rect x="110" y="100" width="12" height="12" fill="#fff" />
    <rect x="90" y="130" width="12" height="12" fill="#fff" />
    <rect x="110" y="130" width="12" height="12" fill="#fff" />
    <rect x="150" y="130" width="10" height="10" fill="#fff" />
    <rect x="170" y="130" width="10" height="10" fill="#fff" />
  </svg>
);

const BuildingIcon4 = () => (
  <svg viewBox="0 0 200 260" className="building-svg">
    {/* Green Library/Hall */}
    <defs>
      <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#27ae60', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#229954', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect x="25" y="85" width="150" height="175" fill="url(#grad6)" rx="8" />
    <circle cx="100" cy="100" r="20" fill="#f1c40f" />
    <rect x="45" y="125" width="28" height="28" fill="#ecf0f1" />
    <rect x="85" y="125" width="28" height="28" fill="#ecf0f1" />
    <rect x="125" y="125" width="28" height="28" fill="#ecf0f1" />
    <rect x="45" y="165" width="28" height="28" fill="#ecf0f1" />
    <rect x="85" y="165" width="28" height="28" fill="#ecf0f1" />
    <rect x="125" y="165" width="28" height="28" fill="#ecf0f1" />
    <polygon points="100,60 25,85 175,85" fill="#1e8449" />
  </svg>
);

// WhereIsMyStuff Logo - Simplified
const LogoIcon = () => (
  <svg viewBox="0 0 40 40" className="logo-icon">
    <circle cx="20" cy="20" r="18" fill="none" stroke="#9d4edd" strokeWidth="2" />
    <path d="M 20 10 Q 28 14 28 20 Q 28 26 20 30 Q 12 26 12 20 Q 12 14 20 10" fill="#e4c1f9" opacity="0.8" />
    <text x="20" y="23" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#9d4edd">WMS</text>
  </svg>
);

export function CampusGallery() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const campusCards: CampusCard[] = [
    {
      id: 1,
      title: 'Main Campus Building',
      description: 'Academic Hub',
      delay: 0.3,
      icon: <BuildingIcon1 />,
    },
    {
      id: 2,
      title: 'Academic Complex',
      description: 'Learning Center',
      delay: 0.6,
      icon: <BuildingIcon2 />,
    },
    {
      id: 3,
      title: 'Sports & Recreation',
      description: 'Activity Zone',
      delay: 0.9,
      icon: <BuildingIcon3 />,
    },
    {
      id: 4,
      title: 'Library & Hall',
      description: 'Knowledge Center',
      delay: 1.2,
      icon: <BuildingIcon4 />,
    },
  ];

  return (
    <div className="campus-gallery-container">
      {campusCards.map((card) => (
        <motion.div
          key={card.id}
          className={`campus-card ${hoveredCard === card.id ? 'hovered' : ''}`}
          initial={{ opacity: 0, scale: 0.8, rotateZ: -5 }}
          animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
          transition={{ delay: card.delay, duration: 0.6 }}
          onMouseEnter={() => setHoveredCard(card.id)}
          onMouseLeave={() => setHoveredCard(null)}
          whileHover={{
            rotateX: 15,
            rotateY: 10,
            scale: 1.1,
          }}
        >
          <div className="glass-card">
            {/* SVG Building Icon */}
            <div className="card-svg-container">
              {card.icon}
            </div>

            {/* Logo Overlay */}
            <div className="logo-overlay">
              <LogoIcon />
            </div>

            {/* Card Text Content */}
            <div className="card-overlay">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
