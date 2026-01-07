"use client";
import '../styles/sidebar.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ role = "Staff Nurse", portalName = "BioFault" }) {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', icon: '📊', path: '/dashboard' },
    { name: 'Fault List', icon: '📋', path: '/faults', badge: 3 },
    { name: 'Update Repair Status', icon: '🛠️', path: '/status' },
    { name: 'Settings', icon: '⚙️', path: '/settings' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-square">✚</div>
        <div className="logo-text">
          <h2>{portalName}</h2>
          <p>{role.includes('Nurse') ? 'Staff Portal' : 'Management'}</p>
        </div>
      </div>

      {/* Action Button for Staff */}
      {role.includes('Nurse') && (
        <button style={{
          width: '100%', padding: '12px', backgroundColor: '#38b0ff', 
          color: 'white', border: 'none', borderRadius: '8px', 
          fontWeight: '600', marginBottom: '24px', cursor: 'pointer'
        }}>
          ✚ Report New Fault
        </button>
      )}

      <nav className="menu-section">
        <p className="menu-label">Main Menu</p>
        {menuItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.path} 
            className={`menu-item ${pathname === item.path ? 'active' : ''}`}
          >
            <div className="menu-link-content">
              <span>{item.icon}</span>
              {item.name}
            </div>
            {item.badge && <span className="badge">{item.badge}</span>}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="" className="user-avatar-small" alt="user" />
            <div style={{ lineHeight: '1.2' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: '700', display: 'block' }}>Sarah Jenkins</span>
              <span style={{ fontSize: '0.7rem', color: '#718096' }}>{role}</span>
            </div>
          </div>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>🚪</button>
        </div>
      </div>
    </aside>
  );
}