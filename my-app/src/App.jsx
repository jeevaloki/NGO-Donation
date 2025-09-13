import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [donations, setDonations] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({ username: '', password: '' });
  const causes = [
    {
      id: 1,
      name: 'Education for All',
      description: 'Help provide quality education to underprivileged children',
      raised: 25000,
      target: 50000,
      image: '📚'
    },
    {
      id: 2,
      name: 'Clean Water Initiative',
      description: 'Bring clean drinking water to rural communities',
      raised: 18000,
      target: 30000,
      image: '💧'
    },
    {
      id: 3,
      name: 'Healthcare Access',
      description: 'Provide medical care to those who need it most',
      raised: 35000,
      target: 60000,
      image: '🏥'
    },
    {
      id: 4,
      name: 'Environmental Conservation',
      description: 'Protect our planet for future generations',
      raised: 12000,
      target: 40000,
      image: '🌱'
    }
  ];
  const Navigation = () => (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>❤️ NGO Donation Platform</h2>
      </div>
      <div className="nav-links">
        <button 
          className={currentView === 'home' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentView('home')}
        >
          Home
        </button>
        <button 
          className={currentView === 'donate' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentView('donate')}
        >
          Donate
        </button>
        <button 
          className={currentView === 'volunteer' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentView('volunteer')}
        >
          Volunteer
        </button>
        <button 
          className={currentView === 'admin' ? 'nav-link active' : 'nav-link'}
          onClick={() => setCurrentView('admin')}
        >
          Admin
        </button>
      </div>
    </nav>
  );
  const Home = () => (
    <div className="home">
      <div className="hero">
        <h1>Making a Difference Together</h1>
        <p>Join us in creating positive change in communities worldwide</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => setCurrentView('donate')}>
            Donate Now
          </button>
          <button className="btn btn-secondary" onClick={() => setCurrentView('volunteer')}>
            Become a Volunteer
          </button>
        </div>
      </div>
      
      <div className="features">
        <h2>Our Impact</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Targeted Causes</h3>
            <p>Donate to specific causes that matter most to you</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Volunteer Opportunities</h3>
            <p>Get involved directly and make hands-on impact</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Transparent Tracking</h3>
            <p>See exactly how your contributions are being used</p>
          </div>
        </div>
      </div>
    </div>
  );
  const DonationPage = () => {
    const [selectedCause, setSelectedCause] = useState(null);
    const [donationAmount, setDonationAmount] = useState('');
    const [donorInfo, setDonorInfo] = useState({ name: '', email: '' });

    const handleDonation = () => {
      if (selectedCause && donationAmount && donorInfo.name && donorInfo.email) {
        const newDonation = {
          id: Date.now(),
          causeId: selectedCause.id,
          causeName: selectedCause.name,
          amount: parseFloat(donationAmount),
          donor: donorInfo.name,
          email: donorInfo.email,
          date: new Date().toLocaleDateString()
        };
        setDonations([...donations, newDonation]);
        
        selectedCause.raised += parseFloat(donationAmount);
        
        alert('Thank you for your donation!');
        setDonationAmount('');
        setDonorInfo({ name: '', email: '' });
        setSelectedCause(null);
      }
    };

    return (
      <div className="donation-page">
        <h1>Support a Cause</h1>
        
        <div className="causes-grid">
          {causes.map(cause => (
            <div 
              key={cause.id} 
              className={`cause-card ${selectedCause?.id === cause.id ? 'selected' : ''}`}
              onClick={() => setSelectedCause(cause)}
            >
              <div className="cause-icon">{cause.image}</div>
              <h3>{cause.name}</h3>
              <p>{cause.description}</p>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(cause.raised / cause.target) * 100}%` }}
                ></div>
              </div>
              <div className="progress-text">
                ${cause.raised.toLocaleString()} raised of ${cause.target.toLocaleString()} goal
              </div>
            </div>
          ))}
        </div>

        {selectedCause && (
          <div className="donation-form">
            <h2>Donate to {selectedCause.name}</h2>
            <div className="form-container">
              <div className="form-group">
                <label>Donation Amount ($)</label>
                <input
                  type="number"
                  min="1"
                  value={donationAmount}
                  onChange={(e) => setDonationAmount(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={donorInfo.name}
                  onChange={(e) => setDonorInfo({...donorInfo, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={donorInfo.email}
                  onChange={(e) => setDonorInfo({...donorInfo, email: e.target.value})}
                />
              </div>
              <button className="btn btn-primary" onClick={handleDonation}>
                Donate ${donationAmount || '0'}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const VolunteerPage = () => {
    const [volunteerData, setVolunteerData] = useState({
      name: '',
      email: '',
      phone: '',
      skills: '',
      availability: '',
      interest: ''
    });

    const handleVolunteerSubmit = () => {
      if (volunteerData.name && volunteerData.email) {
        const newVolunteer = {
          id: Date.now(),
          ...volunteerData,
          dateRegistered: new Date().toLocaleDateString()
        };
        setVolunteers([...volunteers, newVolunteer]);
        alert('Thank you for signing up as a volunteer!');
        setVolunteerData({
          name: '',
          email: '',
          phone: '',
          skills: '',
          availability: '',
          interest: ''
        });
      }
    };

    return (
      <div className="volunteer-page">
        <div className="volunteer-header">
          <h1>Become a Volunteer</h1>
          <p>Join our community of dedicated volunteers making a real difference</p>
        </div>

        <div className="volunteer-benefits">
          <h2>Why Volunteer With Us?</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <span className="benefit-icon">🌟</span>
              <h3>Make Real Impact</h3>
              <p>Directly contribute to meaningful change in communities</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🎯</span>
              <h3>Skill Development</h3>
              <p>Gain valuable experience and develop new skills</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🤝</span>
              <h3>Community</h3>
              <p>Connect with like-minded individuals who care</p>
            </div>
          </div>
        </div>

        <div className="volunteer-form">
          <h2>Volunteer Registration</h2>
          <div className="form-container">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  value={volunteerData.name}
                  onChange={(e) => setVolunteerData({...volunteerData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  value={volunteerData.email}
                  onChange={(e) => setVolunteerData({...volunteerData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={volunteerData.phone}
                  onChange={(e) => setVolunteerData({...volunteerData, phone: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Area of Interest</label>
                <select
                  value={volunteerData.interest}
                  onChange={(e) => setVolunteerData({...volunteerData, interest: e.target.value})}
                >
                  <option value="">Select an area</option>
                  <option value="education">Education</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="environment">Environment</option>
                  <option value="community">Community Development</option>
                  <option value="fundraising">Fundraising</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Skills & Experience</label>
              <textarea
                value={volunteerData.skills}
                onChange={(e) => setVolunteerData({...volunteerData, skills: e.target.value})}
                placeholder="Tell us about your skills, experience, or what you'd like to contribute..."
                rows="4"
              />
            </div>

            <div className="form-group">
              <label>Availability</label>
              <textarea
                value={volunteerData.availability}
                onChange={(e) => setVolunteerData({...volunteerData, availability: e.target.value})}
                placeholder="When are you available? (days, times, frequency)"
                rows="3"
              />
            </div>

            <button className="btn btn-primary" onClick={handleVolunteerSubmit}>
              Register as Volunteer
            </button>
          </div>
        </div>
      </div>
    );
  };
  const AdminPanel = () => {
    const handleAdminLogin = () => {
      if (adminCredentials.username === 'admin' && adminCredentials.password === 'admin123') {
        setIsAdmin(true);
      } else {
        alert('Invalid credentials');
      }
    };

    const handleLogout = () => {
      setIsAdmin(false);
      setAdminCredentials({ username: '', password: '' });
    };

    if (!isAdmin) {
      return (
        <div className="admin-login">
          <div className="login-card">
            <h2>Admin Login</h2>
            <div className="form-container">
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={adminCredentials.username}
                  onChange={(e) => setAdminCredentials({...adminCredentials, username: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={adminCredentials.password}
                  onChange={(e) => setAdminCredentials({...adminCredentials, password: e.target.value})}
                />
              </div>
              <button className="btn btn-primary" onClick={handleAdminLogin}>
                Login
              </button>
            </div>
            <p className="login-hint">Hint: username: admin, password: admin123</p>
          </div>
        </div>
      );
    }

    return (
      <div className="admin-panel">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="admin-stats">
          <div className="stat-card">
            <h3>Total Donations</h3>
            <div className="stat-number">${donations.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <h3>Total Volunteers</h3>
            <div className="stat-number">{volunteers.length}</div>
          </div>
          <div className="stat-card">
            <h3>Active Causes</h3>
            <div className="stat-number">{causes.length}</div>
          </div>
        </div>

        <div className="admin-section">
          <h2>Recent Donations</h2>
          <div className="admin-table">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Donor</th>
                  <th>Cause</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {donations.slice(-10).reverse().map(donation => (
                  <tr key={donation.id}>
                    <td>{donation.date}</td>
                    <td>{donation.donor}</td>
                    <td>{donation.causeName}</td>
                    <td>${donation.amount}</td>
                  </tr>
                ))}
                {donations.length === 0 && (
                  <tr>
                    <td colSpan="4" className="no-data">No donations yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="admin-section">
          <h2>Registered Volunteers</h2>
          <div className="admin-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Interest</th>
                  <th>Date Registered</th>
                </tr>
              </thead>
              <tbody>
                {volunteers.map(volunteer => (
                  <tr key={volunteer.id}>
                    <td>{volunteer.name}</td>
                    <td>{volunteer.email}</td>
                    <td>{volunteer.interest}</td>
                    <td>{volunteer.dateRegistered}</td>
                  </tr>
                ))}
                {volunteers.length === 0 && (
                  <tr>
                    <td colSpan="4" className="no-data">No volunteers registered yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };
  const renderCurrentView = () => {
    switch (currentView) {
      case 'home': return <Home />;
      case 'donate': return <DonationPage />;
      case 'volunteer': return <VolunteerPage />;
      case 'admin': return <AdminPanel />;
      default: return <Home />;
    }
  };

  return (
    <div className="App">
      <Navigation />
      <main className="main-content">
        {renderCurrentView()}
      </main>
    </div>
  );
};

export default App;