import { useState } from 'react';
import { type AppLocation, campusLocations } from '../data/blocks';

interface SidebarProps {
  onSelectLocation: (loc: AppLocation) => void;
  selectedLocation: AppLocation | null;
  onSimulateToggle: (active: boolean) => void;
  isSimulating: boolean;
}

export function Sidebar({ onSelectLocation, selectedLocation, onSimulateToggle, isSimulating }: SidebarProps) {
  const [search, setSearch] = useState('');

  const filteredLocations = campusLocations.filter(loc => 
    loc.name.toLowerCase().includes(search.toLowerCase()) || 
    loc.id.toLowerCase().includes(search.toLowerCase())
  );

  const departments = filteredLocations.filter(l => l.type === 'department');
  const hostels = filteredLocations.filter(l => l.type === 'hostel');
  const amenities = filteredLocations.filter(l => l.type === 'amenity');

  const renderList = (title: string, items: AppLocation[]) => {
    if (items.length === 0) return null;
    return (
      <div className="category-section">
        <h3 className="category-title">{title}</h3>
        <div className="location-list">
          {items.map(loc => (
            <button 
              key={loc.id}
              className={`location-item ${selectedLocation?.id === loc.id ? 'active' : ''}`}
              onClick={() => onSelectLocation(loc)}
            >
              <div className="location-icon" data-type={loc.type}>
                {loc.id.substring(0, 2)}
              </div>
              <div className="location-details">
                <div className="location-name">{loc.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="sidebar glass-panel animate-slide-up">
      <div className="sidebar-header">
        <h1 className="text-gradient">VGEC Navigator</h1>
        <p className="subtitle">Campus Map & Routing</p>
      </div>

      <div className="search-container">
        <input 
          type="text" 
          placeholder="Search for a block or department..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="dev-tools">
        <label className="toggle-label">
          <input 
            type="checkbox" 
            checked={isSimulating}
            onChange={(e) => onSimulateToggle(e.target.checked)} 
          />
          <span>Simulate GPS at Gate</span>
        </label>
      </div>

      <div className="scroll-container">
        {renderList('Departments', departments)}
        {renderList('Hostels', hostels)}
        {renderList('Amenities', amenities)}
        
        {filteredLocations.length === 0 && (
          <div className="no-results">No locations found.</div>
        )}
      </div>
    </div>
  );
}
