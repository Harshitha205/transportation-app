# 🌍 Sustainable Transport - Eco-Friendly Maps Application

A comprehensive, interactive maps application designed to promote sustainable transportation choices. Built with vanilla HTML, CSS, and JavaScript using Leaflet.js, this eco-centric platform helps users reduce their carbon footprint while navigating the world.

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌱 **Carbon Tracking** | Real-time monitoring of CO₂ savings with progress visualization |
| 🚌 **Public Transport** | Bus, Train, Metro routes with fares in ₹ and carbon impact |
| 🚶 **Active Routes** | Walking & cycling paths with safety indicators and health benefits |
| 🚗 **Carpool** | Connect with eco-conscious drivers, ratings & cost sharing |
| ⚡ **EV Charging** | Real-time station availability with connector filtering |
| 🏆 **Eco Rewards** | Points, badges, scratch cards & redeemable rewards |

---

## 🚀 Quick Start

### Option 1: Python Server (Recommended)
```bash
python server.py
```
Browser automatically opens at `http://localhost:8080`

### Option 2: Direct File Access
Double-click `index.html` or open it in your web browser.

---

## 🛠️ Tech Stack

### **Frontend**

| Technology | Version | Purpose |
|------------|---------|---------|
| HTML5 | - | Semantic structure & accessibility |
| CSS3 | - | Modern styling with animations |
| JavaScript | ES6+ | Core application logic |
| Leaflet.js | 1.9.4 | Interactive mapping library |
| Leaflet Routing Machine | 3.2.12 | Route calculation |
| Font Awesome | 6.4.0 | Icon library |

### **Backend**

| Technology | Purpose |
|------------|---------|
| Python 3 | Local HTTP development server |
| http.server | Serving static files with CORS |

### **APIs & Services**

| API | Purpose |
|-----|---------|
| OpenStreetMap | Map tiles & geographic data |
| Nominatim | Geocoding & address lookup |
| OpenRouteService | Turn-by-turn directions |
| Geolocation API | GPS-based user location |

### **Browser Support**

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 70+ | ✅ Supported |
| Firefox | 65+ | ✅ Supported |
| Safari | 12+ | ✅ Supported |
| Edge | 79+ | ✅ Supported |
| Mobile | - | 📱 Optimized |

---

## 📋 Project Structure

```
transportation_app/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling & themes
├── script.js       # Core application logic
├── server.py       # Python development server
├── launch.bat      # Windows launcher script
└── README.md       # Documentation
```

---

## 📱 How to Use

| Action | Steps |
|--------|-------|
| **Search** | Type location → Select from suggestions → Map centers automatically |
| **Directions** | Enter start & destination → Click "Calculate Route" |
| **My Location** | Click 🎯 button → Allow permission → See your position |
| **Transport** | Tap bottom menu → Choose mode → View routes & prices |
| **Rewards** | Track carbon savings → Earn points → Unlock scratch cards |

---

## 🔧 Configuration

### Customize Default Location
```javascript
// In script.js - initializeMap()
this.map = L.map('map').setView([YOUR_LAT, YOUR_LNG], 13);
```

### Add Custom POIs
```javascript
app.addPOI(latitude, longitude, 'Location Name', 'category');
// Categories: restaurant, hotel, gas, hospital, school, shopping, general
```

---

## 🔒 Privacy & Security

- ✅ All location data processed locally in browser
- ✅ No personal data sent to external servers
- ✅ Location requires explicit user permission
- ✅ No tracking pixels or analytics

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Location not working** | Enable browser permissions, use HTTPS, check GPS |
| **Search fails** | Check internet, use specific terms, clear cache |
| **Routes not calculating** | Verify locations accessible, check connectivity |
| **Server issues** | Ensure Python 3 installed, port 8080 available |

---

## 🔮 Future Enhancements

- 🗺️ Offline Maps
- 🚦 Real-time Traffic
- 🌤️ Weather Integration
- ⭐ Save Favorites
- 🔗 Share Locations
- 🌐 Multi-language Support

---

## 📄 License

This project is open source and available under the **MIT License**.

## 🤝 Contributing

Feel free to fork this project and submit pull requests with improvements!

---

**🌱 Start your sustainable journey today! 🗺️✨**