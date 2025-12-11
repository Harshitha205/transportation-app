class SustainableTransportApp {
    constructor() {
        this.map = null;
        this.currentLocationMarker = null;
        this.searchMarkers = [];
        this.routingControl = null;
        this.userLocation = null;
        this.currentFeature = 'routes';
        this.isDarkTheme = false;
        this.carbonSavings = {
            today: 2.5,
            total: 127.3,
            goal: 5.0
        };
        this.ecoPoints = 1547;  // Total points earned
        this.coinsBalance = 274; // Available coins (points that can be spent)
        this.userLevel = 3;
        this.maxLevel = 100;
        this.scratchCards = []; // Available scratch cards
        this.isScratching = false;
        
        // Level system configuration
        this.levelSystem = {
            baseCost: 50,     // Level 1 costs 50 coins
            costIncrement: 10, // Each level increases by 10 coins
            maxLevel: 100,
            scratchCardLevels: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100], // Every 5th level
            levelTitles: {
                1: 'Eco Beginner',
                2: 'Green Starter', 
                3: 'Green Explorer',
                4: 'Eco Champion',
                5: 'Sustainability Hero',
                10: 'Carbon Warrior',
                15: 'Climate Guardian',
                20: 'Earth Protector',
                25: 'Green Master',
                50: 'Eco Legend',
                75: 'Planet Savior',
                100: 'Ultimate Eco Master'
            }
        };
        
        // Scratch card reward templates
        this.scratchCardRewards = [
            { type: 'points', value: 500, title: 'Bonus Points!', description: '+500 Bonus Points', icon: 'fas fa-coins' },
            { type: 'points', value: 750, title: 'Super Points!', description: '+750 Bonus Points', icon: 'fas fa-star' },
            { type: 'points', value: 1000, title: 'Mega Points!', description: '+1000 Bonus Points', icon: 'fas fa-gem' },
            { type: 'discount', value: 10, title: 'Transport Discount!', description: '10% off next ride', icon: 'fas fa-percent' },
            { type: 'discount', value: 20, title: 'Big Discount!', description: '20% off next ride', icon: 'fas fa-tag' },
            { type: 'coupon', value: 'coffee', title: 'Free Coffee!', description: 'Free coffee voucher', icon: 'fas fa-coffee' },
            { type: 'coupon', value: 'meal', title: 'Free Meal!', description: 'Free eco-restaurant meal', icon: 'fas fa-utensils' },
            { type: 'special', value: 'double_points', title: 'Double Points!', description: '2x points for next 24h', icon: 'fas fa-fire' }
        ];
        this.motivationalQuotes = [
            "Every journey towards sustainability makes a difference!",
            "Small changes in transport create big environmental impacts.",
            "Your eco-friendly choices inspire others to follow.",
            "Together we can build a greener future, one trip at a time.",
            "Sustainable transport: Good for you, great for the planet!"
        ];
        
        // Sample data for demonstration with INR prices
        this.sampleData = {
            publicTransport: [
                { 
                    id: 1, 
                    name: 'Central Station', 
                    type: 'train', 
                    lat: 40.7128, 
                    lng: -74.0060, 
                    eta: '5 min',
                    route: 'Express Line - Central to Airport',
                    duration: '45 min',
                    fare: 120,
                    stops: ['Central Station', 'City Mall', 'University', 'Airport'],
                    features: ['AC', 'WiFi', 'Toilet']
                },
                { 
                    id: 2, 
                    name: 'Green Line Bus Stop', 
                    type: 'bus', 
                    lat: 40.7505, 
                    lng: -73.9934, 
                    eta: '12 min',
                    route: 'Bus 102 - City Center to Airport',
                    duration: '65 min',
                    fare: 45,
                    stops: ['City Center', 'Green Park', 'Mall Junction', 'Airport'],
                    features: ['AC', 'Low Floor']
                },
                { 
                    id: 3, 
                    name: 'Metro Hub', 
                    type: 'metro', 
                    lat: 40.7589, 
                    lng: -73.9851, 
                    eta: '8 min',
                    route: 'Blue Line - Downtown to Airport',
                    duration: '38 min',
                    fare: 85,
                    stops: ['Downtown', 'Business District', 'Tech Park', 'Airport'],
                    features: ['AC', 'Fast', 'Frequent']
                },
                {
                    id: 4,
                    name: 'City Express',
                    type: 'bus',
                    lat: 40.7400,
                    lng: -73.9900,
                    eta: '15 min',
                    route: 'Bus 205 - Railway Station to Green Park',
                    duration: '25 min',
                    fare: 25,
                    stops: ['Railway Station', 'Market Square', 'City Hospital', 'Green Park'],
                    features: ['Non-AC', 'Frequent']
                },
                {
                    id: 5,
                    name: 'Premium Express',
                    type: 'train',
                    lat: 40.7300,
                    lng: -74.0100,
                    eta: '3 min',
                    route: 'Premium Express - City Center to International Airport',
                    duration: '35 min',
                    fare: 250,
                    stops: ['City Center', 'Business Hub', 'International Airport'],
                    features: ['Premium AC', 'WiFi', 'Snacks', 'Fast']
                }
            ],
            evStations: [
                { id: 1, name: 'EcoPower Station', lat: 17.4065, lng: 78.4772, available: 3, total: 4, type: 'fast', address: 'HITEC City, Hyderabad', distance: '2.5 km', estimatedTime: '6 min' },
                { id: 2, name: 'GreenCharge Hub', lat: 17.4239, lng: 78.4738, available: 0, total: 6, type: 'rapid', address: 'Gachibowli, Hyderabad', distance: '4.2 km', estimatedTime: '12 min' },
                { id: 3, name: 'SolarCharge Point', lat: 17.3850, lng: 78.4867, available: 2, total: 2, type: 'standard', address: 'Banjara Hills, Hyderabad', distance: '3.8 km', estimatedTime: '10 min' },
                { id: 4, name: 'PowerGrid Station', lat: 17.4126, lng: 78.3984, available: 4, total: 5, type: 'fast', address: 'Kukatpally, Hyderabad', distance: '7.1 km', estimatedTime: '18 min' },
                { id: 5, name: 'Volt Station', lat: 17.3616, lng: 78.4747, available: 1, total: 3, type: 'rapid', address: 'Jubilee Hills, Hyderabad', distance: '5.5 km', estimatedTime: '15 min' },
                { id: 6, name: 'EcoCharge Point', lat: 17.4400, lng: 78.3489, available: 0, total: 4, type: 'standard', address: 'Miyapur, Hyderabad', distance: '8.9 km', estimatedTime: '22 min' }
            ],
            carpoolUsers: [
                { id: 1, name: 'Alex Green', rating: 4.8, seats: 2, lat: 40.7300, lng: -73.9950, destination: 'Downtown' },
                { id: 2, name: 'Sam Eco', rating: 4.9, seats: 1, lat: 40.7200, lng: -74.0100, destination: 'Airport' },
                { id: 3, name: 'Jordan Blue', rating: 4.7, seats: 3, lat: 40.7400, lng: -73.9800, destination: 'University' }
            ]
        };
        
        this.init();
    }
    
    init() {
        try {
            this.initializeMap();
            this.setupEventListeners();
            this.requestUserLocation();
            this.initializeWelcomeCard();
            this.initializeBottomNavigation();
            this.loadUserPreferences();
            
            // Add a small delay to ensure DOM is fully ready
            setTimeout(() => {
                this.validateButtonFunctionality();
            }, 500);
        } catch (error) {
            console.error('Error initializing app:', error);
            this.showNotification('Application initialization error. Please refresh the page.', 'error');
        }
    }
    
    validateButtonFunctionality() {
        // Check if critical buttons exist and are clickable
        const criticalButtons = [
            'locationBtn',
            'settingsBtn', 
            'closeWelcome',
            'publicTransportFAB',
            'routesFAB',
            'carpoolFAB',
            'evStationsFAB',
            'rewardsFAB'
        ];
        
        let missingButtons = [];
        
        criticalButtons.forEach(buttonId => {
            const button = document.getElementById(buttonId);
            if (!button) {
                missingButtons.push(buttonId);
            } else {
                // Add a test class to verify the button is accessible
                button.classList.add('button-validated');
            }
        });
        
        if (missingButtons.length > 0) {
            console.warn('Missing buttons:', missingButtons);
        } else {
            console.log('All critical buttons validated successfully');
        }
        
        // Validate nav items
        const navItems = document.querySelectorAll('.nav-item');
        if (navItems.length === 0) {
            console.warn('No navigation items found');
        } else {
            console.log(`${navItems.length} navigation items found`);
        }
    }
    
    initializeMap() {
        // Initialize map centered on Hyderabad, India
        this.map = L.map('map').setView([17.4065, 78.4772], 13);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);
        
        // Add scale control
        L.control.scale().addTo(this.map);
        
        // Map click handler for adding markers
        this.map.on('click', (e) => {
            if (!this.isRoutingMode) {
                this.addMarker(e.latlng, 'Clicked Location');
            }
        });
    }
    
    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const clearSearch = document.getElementById('clearSearch');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }
        
        if (clearSearch) {
            clearSearch.addEventListener('click', () => {
                this.clearSearch();
            });
        }
        
        // Header controls
        const locationBtn = document.getElementById('locationBtn');
        if (locationBtn) {
            locationBtn.addEventListener('click', () => {
                this.requestUserLocation();
            });
        }
        
        const settingsBtn = document.getElementById('settingsBtn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                this.toggleSettings();
            });
        }
        
        // Welcome card
        const closeWelcome = document.getElementById('closeWelcome');
        if (closeWelcome) {
            closeWelcome.addEventListener('click', () => {
                this.hideWelcomeCard();
            });
        }
        
        // Info panel close button
        const closeInfoBtn = document.getElementById('closeInfo');
        if (closeInfoBtn) {
            closeInfoBtn.addEventListener('click', () => {
                this.hideInfoPanel();
            });
        }
        
        // Bottom navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const feature = e.currentTarget.dataset.feature;
                this.switchFeature(feature);
                // Close info panel when switching features
                this.hideInfoPanel();
            });
        });
        
        // Floating action buttons
        const publicTransportFAB = document.getElementById('publicTransportFAB');
        if (publicTransportFAB) {
            publicTransportFAB.addEventListener('click', () => {
                this.switchFeature('public-transport');
                this.hideInfoPanel();
            });
        }
        
        const routesFAB = document.getElementById('routesFAB');
        if (routesFAB) {
            routesFAB.addEventListener('click', () => {
                this.switchFeature('routes');
                this.hideInfoPanel();
            });
        }
        
        const carpoolFAB = document.getElementById('carpoolFAB');
        if (carpoolFAB) {
            carpoolFAB.addEventListener('click', () => {
                this.switchFeature('carpool');
                this.hideInfoPanel();
            });
        }
        
        const evStationsFAB = document.getElementById('evStationsFAB');
        if (evStationsFAB) {
            evStationsFAB.addEventListener('click', () => {
                this.switchFeature('ev-stations');
                this.hideInfoPanel();
            });
        }
        
        const rewardsFAB = document.getElementById('rewardsFAB');
        if (rewardsFAB) {
            rewardsFAB.addEventListener('click', () => {
                this.switchFeature('rewards');
                this.hideInfoPanel();
            });
        }
        
        // Panel close buttons
        document.querySelectorAll('.close-panel-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const panelId = e.currentTarget.dataset.panel;
                const panel = document.getElementById(panelId);
                if (panel) {
                    panel.classList.add('hidden');
                }
                // Close info panel when closing feature panels
                this.hideInfoPanel();
            });
        });
        
        // Settings sidebar
        const closeSidebar = document.getElementById('closeSidebar');
        if (closeSidebar) {
            closeSidebar.addEventListener('click', () => {
                this.toggleSettings();
            });
        }
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('change', (e) => {
                this.toggleTheme(e.target.checked);
            });
        }
        
        // Scratch card modal events
        const closeScratchModal = document.getElementById('closeScratchModal');
        if (closeScratchModal) {
            closeScratchModal.addEventListener('click', () => {
                this.closeScratchCardModal();
            });
        }
        
        const claimScratchReward = document.getElementById('claimScratchReward');
        if (claimScratchReward) {
            claimScratchReward.addEventListener('click', () => {
                this.claimScratchReward();
            });
        }
        
        // Scratch card interaction
        const scratchCard = document.getElementById('scratchCard');
        if (scratchCard) {
            scratchCard.addEventListener('click', () => {
                this.scratchCard();
            });
        }
        
        // Feature-specific event listeners
        this.setupFeatureEventListeners();
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideAllPanels();
                this.hideInfoPanel();
                this.clearSearch();
            }
        });
        
        // Map click handler to close info panel
        if (this.map) {
            this.map.on('click', () => {
                this.hideInfoPanel();
            });
        }
        
        // Click outside panels to close them
        document.addEventListener('click', (e) => {
            // Check if click is outside any panel
            if (!e.target.closest('.feature-panel') && 
                !e.target.closest('.info-panel') && 
                !e.target.closest('.settings-sidebar') &&
                !e.target.closest('.nav-item') &&
                !e.target.closest('.fab') &&
                !e.target.closest('button')) {
                this.hideInfoPanel();
            }
        });
    }
    
    initializeWelcomeCard() {
        // Set random motivational quote
        const randomQuote = this.motivationalQuotes[Math.floor(Math.random() * this.motivationalQuotes.length)];
        document.getElementById('dailyQuote').textContent = randomQuote;
        
        // Update carbon savings
        document.getElementById('carbonSaved').textContent = `${this.carbonSavings.today} kg CO₂`;
        
        // Update progress bar
        const progressPercentage = (this.carbonSavings.today / this.carbonSavings.goal) * 100;
        document.getElementById('progressFill').style.width = `${Math.min(progressPercentage, 100)}%`;
        
        // Auto-hide after 8 seconds
        setTimeout(() => {
            this.hideWelcomeCard();
        }, 8000);
    }
    
    hideWelcomeCard() {
        document.getElementById('welcomeCard').classList.add('hidden');
    }
    
    initializeBottomNavigation() {
        // Set active state for default feature
        this.updateNavigationState(this.currentFeature);
        // Load default feature
        this.switchFeature(this.currentFeature);
    }
    
    updateNavigationState(feature) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.feature === feature) {
                item.classList.add('active');
            }
        });
    }
    
    switchFeature(feature) {
        if (this.currentFeature === feature) return;
        
        // Hide all panels
        this.hideAllPanels();
        
        // Update navigation
        this.updateNavigationState(feature);
        this.currentFeature = feature;
        
        // Clear existing markers and routes
        this.clearFeatureData();
        
        // Show appropriate panel and load data
        switch (feature) {
            case 'public-transport':
                this.showPublicTransport();
                break;
            case 'routes':
                this.showRoutes();
                break;
            case 'carpool':
                this.showCarpool();
                break;
            case 'ev-stations':
                this.showEVStations();
                break;
            case 'rewards':
                this.showRewards();
                break;
        }
    }
    
    hideAllPanels() {
        document.querySelectorAll('.feature-panel').forEach(panel => {
            panel.classList.add('hidden');
        });
        // Also hide info panel when hiding all panels
        this.hideInfoPanel();
    }
    
    clearFeatureData() {
        // Clear existing markers
        this.clearAllMarkers();
        
        // Clear routing if exists
        if (this.routingControl) {
            this.map.removeControl(this.routingControl);
            this.routingControl = null;
        }
        
        // Hide info panel when clearing feature data
        this.hideInfoPanel();
    }
    
    setupFeatureEventListeners() {
        // Public Transport
        const searchTransportBtn = document.getElementById('searchTransport');
        if (searchTransportBtn) {
            searchTransportBtn.addEventListener('click', () => {
                this.searchPublicTransport();
            });
        }
        
        // Use current location for transport
        const useCurrentLocationBtn = document.getElementById('useCurrentLocationTransport');
        if (useCurrentLocationBtn) {
            useCurrentLocationBtn.addEventListener('click', () => {
                this.useCurrentLocationForTransport();
            });
        }
        
        // Location suggestion buttons
        document.querySelectorAll('.suggestion-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const location = e.currentTarget.dataset.location;
                const coords = e.currentTarget.dataset.coords;
                if (coords) {
                    const coordsArray = coords.split(',');
                    this.selectSuggestedLocation(location, parseFloat(coordsArray[0]), parseFloat(coordsArray[1]));
                }
            });
        });
        
        // Transport input focus events
        const transportFromInput = document.getElementById('transportFrom');
        const transportToInput = document.getElementById('transportTo');
        
        if (transportFromInput) {
            transportFromInput.addEventListener('focus', () => {
                this.showLocationSuggestions();
            });
            transportFromInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchPublicTransport();
                }
            });
        }
        
        if (transportToInput) {
            transportToInput.addEventListener('focus', () => {
                this.showLocationSuggestions();
            });
            transportToInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchPublicTransport();
                }
            });
        }
        
        // Routes
        const calculateJourneyBtn = document.getElementById('calculateJourney');
        if (calculateJourneyBtn) {
            calculateJourneyBtn.addEventListener('click', () => {
                this.calculateJourney();
            });
        }
        
        // Use current location for route source
        const useCurrentLocationRouteBtn = document.getElementById('useCurrentLocationRoute');
        if (useCurrentLocationRouteBtn) {
            useCurrentLocationRouteBtn.addEventListener('click', () => {
                this.useCurrentLocationForRoute();
            });
        }
        
        // Vehicle type buttons
        document.querySelectorAll('.vehicle-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.vehicle-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.selectedVehicle = e.currentTarget.dataset.vehicle;
            });
        });
        
        // Carpool
        const findCarpoolBtn = document.getElementById('findCarpool');
        if (findCarpoolBtn) {
            findCarpoolBtn.addEventListener('click', () => {
                this.findCarpool();
            });
        }
        
        // Unlock level button
        const unlockLevelBtn = document.getElementById('unlockLevelBtn');
        if (unlockLevelBtn) {
            unlockLevelBtn.addEventListener('click', () => {
                this.unlockNextLevel();
            });
        }
    }
    
    toggleSettings() {
        const sidebar = document.getElementById('settingsSidebar');
        sidebar.classList.toggle('hidden');
    }
    
    toggleTheme(isDark) {
        this.isDarkTheme = isDark;
        document.body.classList.toggle('dark-theme', isDark);
        
        // Update map tiles for theme
        if (this.map) {
            this.updateMapTheme();
        }
        
        // Save preference
        localStorage.setItem('darkTheme', isDark);
    }
    
    updateMapTheme() {
        // Remove existing tile layer
        this.map.eachLayer((layer) => {
            if (layer instanceof L.TileLayer) {
                this.map.removeLayer(layer);
            }
        });
        
        // Add appropriate tile layer
        const tileUrl = this.isDarkTheme 
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
            
        L.tileLayer(tileUrl, {
            attribution: this.isDarkTheme 
                ? '© CARTO © OpenStreetMap contributors'
                : '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);
    }
    
    loadUserPreferences() {
        // Load theme preference
        const savedTheme = localStorage.getItem('darkTheme') === 'true';
        if (savedTheme) {
            document.getElementById('themeToggle').checked = true;
            this.toggleTheme(true);
        }
    }
    
    showLoading(text = 'Loading...') {
        const spinner = document.getElementById('loadingSpinner');
        const loadingText = document.querySelector('.loading-text');
        loadingText.textContent = text;
        spinner.classList.remove('hidden');
    }
    
    hideLoading() {
        document.getElementById('loadingSpinner').classList.add('hidden');
    }
    
    async requestUserLocation() {
        if (!navigator.geolocation) {
            this.showNotification('Geolocation is not supported by this browser.', 'error');
            return;
        }
        
        this.showLoading('Getting your location...');
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.hideLoading();
                const { latitude, longitude } = position.coords;
                this.userLocation = [latitude, longitude];
                
                // Update map view
                this.map.setView([latitude, longitude], 15);
                
                // Add/update current location marker
                if (this.currentLocationMarker) {
                    this.map.removeLayer(this.currentLocationMarker);
                }
                
                this.currentLocationMarker = L.circleMarker([latitude, longitude], {
                    color: '#4CAF50',
                    fillColor: '#4CAF50',
                    fillOpacity: 0.8,
                    radius: 8,
                    className: 'current-location-marker'
                }).addTo(this.map);
                
                this.currentLocationMarker.bindPopup(`
                    <div class="popup-content">
                        <h4><i class="fas fa-map-marker-alt"></i> Your Location</h4>
                        <p>Lat: ${latitude.toFixed(6)}</p>
                        <p>Lng: ${longitude.toFixed(6)}</p>
                        <p><small>Accuracy: ±${position.coords.accuracy}m</small></p>
                    </div>
                `);
                
                this.showNotification('Location found!', 'success');
            },
            (error) => {
                this.hideLoading();
                let message = 'Unable to get your location.';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        message = 'Location access denied by user.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        message = 'Location information is unavailable.';
                        break;
                    case error.TIMEOUT:
                        message = 'Location request timed out.';
                        break;
                }
                this.showNotification(message, 'error');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000
            }
        );
    }
    
    async handleSearch(query) {
        if (query.length < 3) {
            this.hideSearchResults();
            return;
        }
        
        try {
            // Using Nominatim API for geocoding
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`
            );
            const results = await response.json();
            
            this.displaySearchResults(results);
        } catch (error) {
            console.error('Search error:', error);
            this.showNotification('Search failed. Please try again.', 'error');
        }
    }
    
    displaySearchResults(results) {
        const searchResults = document.getElementById('searchResults');
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
            searchResults.style.display = 'block';
            return;
        }
        
        searchResults.innerHTML = results.map(result => `
            <div class="search-result-item" onclick="app.selectSearchResult(${result.lat}, ${result.lon}, '${result.display_name.replace(/'/g, "\\'")}')">
                <div class="search-result-title">${result.name || result.display_name.split(',')[0]}</div>
                <div class="search-result-address">${result.display_name}</div>
            </div>
        `).join('');
        
        searchResults.style.display = 'block';
    }
    
    selectSearchResult(lat, lon, name) {
        this.map.setView([lat, lon], 16);
        this.addMarker([lat, lon], name);
        this.hideSearchResults();
        document.getElementById('searchInput').value = name;
        
        this.showInfoPanel({
            title: name,
            content: [
                { label: 'Latitude', value: lat.toFixed(6) },
                { label: 'Longitude', value: lon.toFixed(6) },
                { label: 'Zoom Level', value: this.map.getZoom() }
            ]
        });
    }
    
    hideSearchResults() {
        document.getElementById('searchResults').style.display = 'none';
    }
    
    clearSearch() {
        document.getElementById('searchInput').value = '';
        this.hideSearchResults();
    }
    
    addMarker(latlng, title, info = null) {
        // Create custom marker
        const marker = L.marker(latlng, {
            icon: L.divIcon({
                className: 'custom-marker',
                html: '<i class="fas fa-map-marker-alt"></i>',
                iconSize: [25, 25],
                iconAnchor: [12, 25]
            })
        }).addTo(this.map);
        
        // Add popup
        const popupContent = `
            <div class="popup-content">
                <h4><i class="fas fa-map-marker-alt"></i> ${title}</h4>
                <p>Lat: ${latlng.lat ? latlng.lat.toFixed(6) : latlng[0].toFixed(6)}</p>
                <p>Lng: ${latlng.lng ? latlng.lng.toFixed(6) : latlng[1].toFixed(6)}</p>
                ${info ? `<div class="marker-info">${info}</div>` : ''}
                <div class="popup-actions">
                    <button onclick="app.getDirectionsTo(${latlng.lat || latlng[0]}, ${latlng.lng || latlng[1]})" class="btn btn-primary btn-sm">
                        <i class="fas fa-route"></i> Directions
                    </button>
                </div>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        this.searchMarkers.push(marker);
        
        return marker;
    }
    
    toggleRoutingMode() {
        this.isRoutingMode = !this.isRoutingMode;
        const routingPanel = document.getElementById('routingPanel');
        const routingBtn = document.getElementById('routingBtn');
        
        if (this.isRoutingMode) {
            routingPanel.classList.remove('hidden');
            routingBtn.classList.add('active');
            this.showNotification('Routing mode enabled. Click on map to set waypoints.', 'info');
        } else {
            routingPanel.classList.add('hidden');
            routingBtn.classList.remove('active');
            this.clearRoute();
        }
    }
    
    useCurrentLocationAsStart() {
        if (!this.userLocation) {
            this.showNotification('Current location not available. Please enable location services.', 'error');
            return;
        }
        
        document.getElementById('routeFrom').value = `Current Location (${this.userLocation[0].toFixed(4)}, ${this.userLocation[1].toFixed(4)})`;
    }
    
    async calculateRoute() {
        const fromInput = document.getElementById('routeFrom');
        const toInput = document.getElementById('routeTo');
        
        if (!fromInput.value || !toInput.value) {
            this.showNotification('Please enter both starting point and destination.', 'error');
            return;
        }
        
        this.showLoading('Calculating route...');
        
        try {
            // Get coordinates for start and end points
            const fromCoords = await this.geocodeAddress(fromInput.value);
            const toCoords = await this.geocodeAddress(toInput.value);
            
            if (!fromCoords || !toCoords) {
                throw new Error('Unable to find one or both locations');
            }
            
            // Clear existing route
            this.clearRoute();
            
            // Create routing control
            this.routingControl = L.Routing.control({
                waypoints: [
                    L.latLng(fromCoords[0], fromCoords[1]),
                    L.latLng(toCoords[0], toCoords[1])
                ],
                routeWhileDragging: true,
                addWaypoints: false,
                createMarker: (i, waypoint, n) => {
                    const isStart = i === 0;
                    return L.marker(waypoint.latLng, {
                        icon: L.divIcon({
                            className: isStart ? 'route-start-marker' : 'route-end-marker',
                            html: `<i class="fas fa-${isStart ? 'circle' : 'map-marker-alt'}"></i>`,
                            iconSize: [25, 25],
                            iconAnchor: [12, 25]
                        })
                    });
                }
            }).addTo(this.map);
            
            this.routingControl.on('routesfound', (e) => {
                this.hideLoading();
                const route = e.routes[0];
                this.displayRouteInfo(route);
            });
            
            this.routingControl.on('routingerror', (e) => {
                this.hideLoading();
                this.showNotification('Route calculation failed. Please try different locations.', 'error');
            });
            
        } catch (error) {
            this.hideLoading();
            this.showNotification('Error calculating route: ' + error.message, 'error');
        }
    }
    
    async geocodeAddress(address) {
        // Check if it's current location
        if (address.startsWith('Current Location') && this.userLocation) {
            return this.userLocation;
        }
        
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
            );
            const results = await response.json();
            
            if (results.length > 0) {
                return [parseFloat(results[0].lat), parseFloat(results[0].lon)];
            }
            return null;
        } catch (error) {
            console.error('Geocoding error:', error);
            return null;
        }
    }
    
    displayRouteInfo(route) {
        const routeInfo = document.getElementById('routeInfo');
        const summary = route.summary;
        
        // Convert distance to appropriate units
        let distance = summary.totalDistance;
        let unit = 'm';
        if (distance >= 1000) {
            distance = (distance / 1000).toFixed(1);
            unit = 'km';
        }
        
        // Convert time to hours and minutes
        const totalMinutes = Math.round(summary.totalTime / 60);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        let timeText = '';
        if (hours > 0) {
            timeText = `${hours}h ${minutes}m`;
        } else {
            timeText = `${minutes}m`;
        }
        
        routeInfo.innerHTML = `
            <div class="route-summary">
                <span class="route-distance">${distance} ${unit}</span>
                <span class="route-time"><i class="fas fa-clock"></i> ${timeText}</span>
            </div>
            <div class="route-instructions">
                <small><i class="fas fa-info-circle"></i> Route calculated using OpenStreetMap data</small>
            </div>
        `;
        
        routeInfo.classList.add('show');
    }
    
    clearRoute() {
        if (this.routingControl) {
            this.map.removeControl(this.routingControl);
            this.routingControl = null;
        }
        
        document.getElementById('routeFrom').value = '';
        document.getElementById('routeTo').value = '';
        document.getElementById('routeInfo').classList.remove('show');
    }
    
    getDirectionsTo(lat, lng) {
        this.isRoutingMode = true;
        document.getElementById('routingPanel').classList.remove('hidden');
        document.getElementById('routeTo').value = `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
        
        if (this.userLocation) {
            this.useCurrentLocationAsStart();
        }
    }
    
    showInfoPanel(data) {
        const infoPanel = document.getElementById('infoPanel');
        const infoTitle = document.getElementById('infoTitle');
        const infoContent = document.getElementById('infoContent');
        
        infoTitle.textContent = data.title;
        infoContent.innerHTML = data.content.map(item => `
            <div class="info-item">
                <div class="info-label">${item.label}:</div>
                <div class="info-value">${item.value}</div>
            </div>
        `).join('');
        
        infoPanel.classList.remove('hidden');
    }
    
    hideInfoPanel() {
        document.getElementById('infoPanel').classList.add('hidden');
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles for notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Auto remove notification
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            }, 300);
        }, 4000);
    }
    
    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-triangle',
            warning: 'exclamation-circle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    }
    
    getNotificationColor(type) {
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            warning: '#ff9800',
            info: '#2196F3'
        };
        return colors[type] || '#2196F3';
    }
    
    // Utility method to clear all markers
    clearAllMarkers() {
        this.searchMarkers.forEach(marker => {
            this.map.removeLayer(marker);
        });
        this.searchMarkers = [];
        // Hide info panel when clearing markers
        this.hideInfoPanel();
    }
    
    // Method to add points of interest
    addPOI(lat, lng, title, category = 'general') {
        const icons = {
            restaurant: 'utensils',
            hotel: 'bed',
            gas: 'gas-pump',
            hospital: 'hospital',
            school: 'graduation-cap',
            shopping: 'shopping-cart',
            general: 'map-marker-alt'
        };
        
        const marker = L.marker([lat, lng], {
            icon: L.divIcon({
                className: `poi-marker poi-${category}`,
                html: `<i class="fas fa-${icons[category] || icons.general}"></i>`,
                iconSize: [30, 30],
                iconAnchor: [15, 30]
            })
        }).addTo(this.map);
        
        marker.bindPopup(`
            <div class="popup-content">
                <h4><i class="fas fa-${icons[category] || icons.general}"></i> ${title}</h4>
                <p><strong>Category:</strong> ${category}</p>
                <div class="popup-actions">
                    <button onclick="app.getDirectionsTo(${lat}, ${lng})" class="btn btn-primary btn-sm">
                        <i class="fas fa-route"></i> Directions
                    </button>
                </div>
            </div>
        `);
        
        return marker;
    }
    
    // Sustainable Transport Feature Methods
    
    showPublicTransport() {
        document.getElementById('publicTransportPanel').classList.remove('hidden');
        this.showLocationSuggestions();
        this.loadPublicTransportData();
    }
    
    showLocationSuggestions() {
        document.getElementById('locationSuggestions').classList.remove('hidden');
    }
    
    selectSuggestedLocation(location, lat, lng) {
        const activeInput = document.activeElement;
        if (activeInput && (activeInput.id === 'transportFrom' || activeInput.id === 'transportTo')) {
            activeInput.value = location;
            activeInput.dataset.lat = lat;
            activeInput.dataset.lng = lng;
        }
        
        // Hide info panel when selecting new location
        this.hideInfoPanel();
        
        // Clear existing markers first
        this.clearAllMarkers();
        
        // Zoom to the selected location with higher zoom level
        this.map.setView([lat, lng], 17);
        
        // Add a marker for the selected location
        const marker = L.marker([lat, lng], {
            icon: L.divIcon({
                className: 'selected-location-marker',
                html: '<i class="fas fa-map-marker-alt"></i>',
                iconSize: [25, 25],
                iconAnchor: [12, 25]
            })
        }).addTo(this.map);
        
        marker.bindPopup(`
            <div class="popup-content">
                <h4><i class="fas fa-map-marker-alt"></i> ${location}</h4>
                <p><strong>Coordinates:</strong> ${lat.toFixed(6)}, ${lng.toFixed(6)}</p>
                <p><strong>Status:</strong> Location selected</p>
            </div>
        `);
        
        this.searchMarkers.push(marker);
        
        // Hide suggestions after selection
        setTimeout(() => {
            document.getElementById('locationSuggestions').classList.add('hidden');
        }, 300);
        
        // Show success notification
        this.showNotification(`Selected: ${location}`, 'success');
    }
    
    useCurrentLocationForTransport() {
        if (!this.userLocation) {
            this.showNotification('Current location not available. Please enable location services.', 'error');
            return;
        }
        
        const fromInput = document.getElementById('transportFrom');
        fromInput.value = `Current Location (${this.userLocation[0].toFixed(4)}, ${this.userLocation[1].toFixed(4)})`;
        fromInput.dataset.lat = this.userLocation[0];
        fromInput.dataset.lng = this.userLocation[1];
        
        this.showNotification('Using your current location', 'success');
    }
    
    searchPublicTransport() {
        const fromInput = document.getElementById('transportFrom');
        const toInput = document.getElementById('transportTo');
        
        if (!fromInput.value || !toInput.value) {
            this.showNotification('Please enter both starting point and destination', 'warning');
            return;
        }
        
        // Hide info panel when starting new search
        this.hideInfoPanel();
        
        this.showLoading('Searching for transport options...');
        
        // Hide suggestions
        document.getElementById('locationSuggestions').classList.add('hidden');
        
        // Get coordinates for both locations - use actual coordinates from the suggestions
        let fromLat, fromLng, toLat, toLng;
        
        // Check if coordinates are stored in dataset
        if (fromInput.dataset.lat && fromInput.dataset.lng) {
            fromLat = parseFloat(fromInput.dataset.lat);
            fromLng = parseFloat(fromInput.dataset.lng);
        } else {
            // Use current location or default
            fromLat = this.userLocation ? this.userLocation[0] : 17.4475;
            fromLng = this.userLocation ? this.userLocation[1] : 78.3984;
        }
        
        if (toInput.dataset.lat && toInput.dataset.lng) {
            toLat = parseFloat(toInput.dataset.lat);
            toLng = parseFloat(toInput.dataset.lng);
        } else {
            // Default to Hyderabad Airport if no coordinates
            toLat = 17.2403;
            toLng = 78.4294;
        }
        
        // Clear existing markers
        this.clearAllMarkers();
        
        // Add markers for start and end points
        this.addRouteMarkers(fromLat, fromLng, toLat, toLng);
        
        // Show route path on map
        this.drawRoutePath(fromLat, fromLng, toLat, toLng);
        
        // Fit map to show both points with proper zoom
        const bounds = L.latLngBounds([[fromLat, fromLng], [toLat, toLng]]);
        this.map.fitBounds(bounds, { padding: [80, 80], maxZoom: 15 });
        
        // Simulate API call
        setTimeout(() => {
            this.hideLoading();
            this.displayEnhancedTransportResults(fromInput.value, toInput.value);
        }, 2000);
    }
    
    displayEnhancedTransportResults(from, to) {
        const resultsContainer = document.getElementById('transportResults');
        const optionsContainer = document.getElementById('transportOptions');
        const routeCount = document.getElementById('routeCount');
        
        // Show results section
        resultsContainer.classList.remove('hidden');
        
        // Update route count
        routeCount.textContent = `${this.sampleData.publicTransport.length} routes found`;
        
        // Generate transport option cards
        optionsContainer.innerHTML = this.sampleData.publicTransport.map(transport => {
            const iconEmoji = this.getTransportEmoji(transport.type);
            
            return `
                <div class="transport-option-card" data-transport-id="${transport.id}">
                    <div class="transport-card-header">
                        <div class="transport-info">
                            <div class="transport-icon ${transport.type}">
                                ${iconEmoji}
                            </div>
                            <div class="transport-details">
                                <h4>${transport.route}</h4>
                                <div class="transport-route">Next departure: ${transport.eta}</div>
                                <div class="transport-time"><i class="fas fa-clock"></i> ${transport.duration}</div>
                            </div>
                        </div>
                        <div class="transport-fare">₹${transport.fare}
                        </div>
                    </div>
                    <div class="transport-card-body">
                        <div class="transport-features">
                            ${transport.features.map(feature => `
                                <div class="feature-item">
                                    <i class="fas fa-check-circle"></i>
                                    <span>${feature}</span>
                                </div>
                            `).join('')}
                        </div>
                        <div class="transport-actions">
                            <button class="book-btn" onclick="app.bookTransport(${transport.id})">
                                <i class="fas fa-ticket-alt"></i> Book Now
                            </button>
                            <button class="details-btn" onclick="app.showTransportDetails(${transport.id})">
                                <i class="fas fa-info-circle"></i> Details
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        // Show route preview
        this.showRoutePreview(from, to);
        
        // Add click handlers for transport cards
        document.querySelectorAll('.transport-option-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't trigger if clicking on buttons
                if (e.target.closest('button')) return;
                
                // Toggle selected state
                document.querySelectorAll('.transport-option-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                
                const transportId = parseInt(card.dataset.transportId);
                this.selectTransportOption(transportId);
            });
        });
    }
    
    getTransportEmoji(type) {
        const emojis = {
            bus: '🚌',
            train: '🚆',
            metro: '🚇'
        };
        return emojis[type] || '🚌';
    }
    
    selectTransportOption(transportId) {
        const transport = this.sampleData.publicTransport.find(t => t.id === transportId);
        if (transport) {
            // Highlight route on map
            this.highlightTransportRoute(transport);
            this.showNotification(`Selected: ${transport.route}`, 'info');
        }
    }
    
    bookTransport(transportId) {
        const transport = this.sampleData.publicTransport.find(t => t.id === transportId);
        if (transport) {
            // Simulate booking process
            this.showLoading('Processing booking...');
            
            setTimeout(() => {
                this.hideLoading();
                this.showBookingConfirmation(transport);
                
                // Update carbon savings with points
                const carbonSaved = this.calculateCarbonSavings(transport.type, transport.duration);
                this.addCarbonSavingsWithPoints(carbonSaved);
            }, 2000);
        }
    }
    
    showTransportDetails(transportId) {
        const transport = this.sampleData.publicTransport.find(t => t.id === transportId);
        if (transport) {
            const detailsContent = `
                <div class="transport-details-modal">
                    <h3>${transport.route}</h3>
                    <div class="details-grid">
                        <div class="detail-item">
                            <strong>Fare:</strong> ₹${transport.fare}
                        </div>
                        <div class="detail-item">
                            <strong>Duration:</strong> ${transport.duration}
                        </div>
                        <div class="detail-item">
                            <strong>Next Departure:</strong> ${transport.eta}
                        </div>
                        <div class="detail-item">
                            <strong>Stops:</strong> ${transport.stops.join(' → ')}
                        </div>
                        <div class="detail-item">
                            <strong>Features:</strong> ${transport.features.join(', ')}
                        </div>
                        <div class="detail-item carbon-info">
                            <strong>Carbon Saved:</strong> ≈${this.calculateCarbonSavings(transport.type, transport.duration).toFixed(1)} kg CO₂
                        </div>
                    </div>
                </div>
            `;
            
            this.showInfoPanel({
                title: 'Transport Details',
                content: [{ label: '', value: detailsContent }]
            });
        }
    }
    
    showBookingConfirmation(transport) {
        const bookingId = 'TXN' + Date.now().toString().slice(-6);
        
        this.showNotification(`
            Booking Confirmed! 🎉<br>
            Booking ID: ${bookingId}<br>
            Route: ${transport.route}<br>
            Fare: ₹${transport.fare}
        `, 'success');
    }
    
    calculateCarbonSavings(transportType, duration) {
        // Approximate carbon savings compared to private vehicle
        const durationMinutes = parseInt(duration);
        const baseSavings = {
            bus: 0.8,     // kg CO2 per hour
            train: 1.2,   // kg CO2 per hour  
            metro: 1.5    // kg CO2 per hour
        };
        
        return (baseSavings[transportType] || 0.8) * (durationMinutes / 60);
    }
    
    highlightTransportRoute(transport) {
        // Clear existing highlights
        this.clearAllMarkers();
        
        // Add route markers
        const startCoords = [transport.lat, transport.lng];
        const marker = L.marker(startCoords, {
            icon: L.divIcon({
                className: 'transport-route-marker',
                html: `<div class="transport-icon ${transport.type}">${this.getTransportEmoji(transport.type)}</div>`,
                iconSize: [40, 40],
                iconAnchor: [20, 40]
            })
        }).addTo(this.map);
        
        marker.bindPopup(`
            <div class="popup-content transport-popup">
                <h4>${transport.route}</h4>
                <p><strong>Fare:</strong> ₹${transport.fare}</p>
                <p><strong>Duration:</strong> ${transport.duration}</p>
                <p><strong>Next:</strong> ${transport.eta}</p>
            </div>
        `);
        
        this.searchMarkers.push(marker);
        
        // Center map on the route
        this.map.setView(startCoords, 14);
    }
    
    showRoutePreview(from, to) {
        const routePreview = document.getElementById('routePreview');
        routePreview.classList.remove('hidden');
        
        // Update preview info
        const previewInfo = document.querySelector('.preview-info span');
        previewInfo.textContent = `Route from ${from} to ${to} highlighted on the main map`;
    }
    
    addRouteMarkers(fromLat, fromLng, toLat, toLng) {
        // Add start marker
        const startMarker = L.marker([fromLat, fromLng], {
            icon: L.divIcon({
                className: 'route-start-marker',
                html: '<div class="route-marker start"><i class="fas fa-circle"></i></div>',
                iconSize: [30, 30],
                iconAnchor: [15, 30]
            })
        }).addTo(this.map);
        
        startMarker.bindPopup(`
            <div class="popup-content">
                <h4><i class="fas fa-circle" style="color: #4CAF50;"></i> Starting Point</h4>
                <p>Coordinates: ${fromLat.toFixed(6)}, ${fromLng.toFixed(6)}</p>
            </div>
        `);
        
        // Add end marker
        const endMarker = L.marker([toLat, toLng], {
            icon: L.divIcon({
                className: 'route-end-marker',
                html: '<div class="route-marker end"><i class="fas fa-map-marker-alt"></i></div>',
                iconSize: [30, 30],
                iconAnchor: [15, 30]
            })
        }).addTo(this.map);
        
        endMarker.bindPopup(`
            <div class="popup-content">
                <h4><i class="fas fa-map-marker-alt" style="color: #F44336;"></i> Destination</h4>
                <p>Coordinates: ${toLat.toFixed(6)}, ${toLng.toFixed(6)}</p>
            </div>
        `);
        
        this.searchMarkers.push(startMarker, endMarker);
    }
    
    drawRoutePath(fromLat, fromLng, toLat, toLng) {
        // Create a more realistic curved route between start and end points
        const routeCoordinates = [
            [fromLat, fromLng],
            // Add intermediate waypoints for a curved path
            [fromLat + (toLat - fromLat) * 0.25, fromLng + (toLng - fromLng) * 0.25 + 0.005],
            [fromLat + (toLat - fromLat) * 0.5, fromLng + (toLng - fromLng) * 0.5 - 0.003],
            [fromLat + (toLat - fromLat) * 0.75, fromLng + (toLng - fromLng) * 0.75 + 0.002],
            [toLat, toLng]
        ];
        
        // Draw the main route line
        const routeLine = L.polyline(routeCoordinates, {
            color: '#2E7D32',
            weight: 5,
            opacity: 0.9,
            dashArray: '8, 12',
            className: 'route-line'
        }).addTo(this.map);
        
        // Add a thicker background line for better visibility
        const backgroundLine = L.polyline(routeCoordinates, {
            color: '#FFFFFF',
            weight: 8,
            opacity: 0.8
        }).addTo(this.map);
        
        // Add route line to markers array for cleanup
        this.searchMarkers.push(backgroundLine, routeLine);
        
        // Add route distance and time info at midpoint
        const midPoint = [(fromLat + toLat) / 2, (fromLng + toLng) / 2];
        const distance = this.calculateDistance(fromLat, fromLng, toLat, toLng);
        const estimatedTime = Math.round(distance * 2.5); // Rough estimate: 2.5 min per km
        
        const routeInfoMarker = L.marker(midPoint, {
            icon: L.divIcon({
                className: 'route-info-marker',
                html: `<div class="route-info-popup">
                    <div style="font-weight: bold;">${distance.toFixed(1)} km</div>
                    <div style="font-size: 0.8em;">~${estimatedTime} min</div>
                </div>`,
                iconSize: [80, 35],
                iconAnchor: [40, 17]
            })
        }).addTo(this.map);
        
        routeInfoMarker.bindPopup(`
            <div class="popup-content">
                <h4><i class="fas fa-route"></i> Route Information</h4>
                <p><strong>Distance:</strong> ${distance.toFixed(2)} km</p>
                <p><strong>Estimated Time:</strong> ${estimatedTime} minutes</p>
                <p><strong>Transport Mode:</strong> Public Transport</p>
            </div>
        `);
        
        this.searchMarkers.push(routeInfoMarker);
        
        // Add animated direction arrows along the route
        this.addDirectionArrows(routeCoordinates);
    }
    
    calculateDistance(lat1, lng1, lat2, lng2) {
        // Haversine formula to calculate distance between two points
        const R = 6371; // Earth's radius in kilometers
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }
    
    addDirectionArrows(routeCoordinates) {
        // Add direction arrows along the route for better visualization
        for (let i = 1; i < routeCoordinates.length; i++) {
            const start = routeCoordinates[i - 1];
            const end = routeCoordinates[i];
            const midLat = (start[0] + end[0]) / 2;
            const midLng = (start[1] + end[1]) / 2;
            
            // Calculate arrow rotation based on direction
            const angle = Math.atan2(end[1] - start[1], end[0] - start[0]) * 180 / Math.PI;
            
            const arrow = L.marker([midLat, midLng], {
                icon: L.divIcon({
                    className: 'route-arrow',
                    html: `<div style="transform: rotate(${angle + 90}deg); color: #2E7D32; font-size: 12px;">▲</div>`,
                    iconSize: [12, 12],
                    iconAnchor: [6, 6]
                })
            }).addTo(this.map);
            
            this.searchMarkers.push(arrow);
        }
    }
    
    loadPublicTransportData() {
        // Add public transport markers to map
        this.sampleData.publicTransport.forEach(station => {
            const icon = this.getTransportIcon(station.type);
            const marker = L.marker([station.lat, station.lng], {
                icon: L.divIcon({
                    className: 'transport-marker',
                    html: `<div class="transport-icon ${station.type}"><i class="fas fa-${icon}"></i></div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 30]
                })
            }).addTo(this.map);
            
            marker.bindPopup(`
                <div class="popup-content transport-popup">
                    <h4><i class="fas fa-${icon}"></i> ${station.name}</h4>
                    <p><strong>Type:</strong> ${station.type.charAt(0).toUpperCase() + station.type.slice(1)}</p>
                    <p><strong>Next arrival:</strong> <span class="eta">${station.eta}</span></p>
                    <div class="popup-actions">
                        <button onclick="app.getDirectionsTo(${station.lat}, ${station.lng})" class="btn btn-eco-primary btn-sm">
                            <i class="fas fa-route"></i> Directions
                        </button>
                    </div>
                </div>
            `);
            
            this.searchMarkers.push(marker);
        });
    }
    
    getTransportIcon(type) {
        const icons = {
            bus: 'bus',
            train: 'train',
            metro: 'subway',
            tram: 'streetcar'
        };
        return icons[type] || 'bus';
    }
    
    findPublicTransport() {
        const from = document.getElementById('transportFrom').value;
        const to = document.getElementById('transportTo').value;
        
        if (!from || !to) {
            this.showNotification('Please enter both start and destination', 'warning');
            return;
        }
        
        this.showLoading('Finding public transport routes...');
        
        // Simulate API call
        setTimeout(() => {
            this.hideLoading();
            this.displayTransportResults([
                {
                    route: 'Bus 42 → Metro Green → Bus 18',
                    duration: '32 min',
                    walking: '8 min walk',
                    carbon: '1.2 kg CO₂ saved',
                    cost: '$3.50'
                },
                {
                    route: 'Metro Blue → Train Express',
                    duration: '28 min',
                    walking: '12 min walk',
                    carbon: '2.1 kg CO₂ saved',
                    cost: '$4.25'
                }
            ]);
        }, 2000);
    }
    
    displayTransportResults(results) {
        const container = document.getElementById('transportResults');
        container.innerHTML = results.map(result => `
            <div class="transport-result">
                <div class="route-overview">
                    <h4>${result.route}</h4>
                    <div class="route-stats">
                        <span class="duration"><i class="fas fa-clock"></i> ${result.duration}</span>
                        <span class="walking"><i class="fas fa-walking"></i> ${result.walking}</span>
                    </div>
                </div>
                <div class="route-benefits">
                    <span class="carbon-saved"><i class="fas fa-leaf"></i> ${result.carbon}</span>
                    <span class="cost"><i class="fas fa-dollar-sign"></i> ${result.cost}</span>
                </div>
                <button class="btn btn-eco-primary btn-sm select-route">Select Route</button>
            </div>
        `).join('');
    }
    
    showRoutes() {
        document.getElementById('routesPanel').classList.remove('hidden');
        this.loadRouteInterface();
    }

    loadRouteInterface() {
        // Initialize route interface with default selections
        this.selectedVehicle = 'car';
        this.routeSource = '';
        this.routeDestination = '';
        
        // Clear any existing route results
        document.getElementById('routeResults').classList.add('hidden');
        document.getElementById('routeResults').innerHTML = '';
    }
    
    async calculateJourney() {
        const sourceInput = document.getElementById('routeSource');
        const destinationInput = document.getElementById('routeDestination');
        const selectedVehicle = document.querySelector('.vehicle-btn.active').dataset.vehicle;
        
        if (!sourceInput.value.trim() || !destinationInput.value.trim()) {
            this.showNotification('Please enter both source and destination', 'warning');
            return;
        }
        
        // Hide info panel when starting new route calculation
        this.hideInfoPanel();
        
        this.showLoading('Calculating optimal route...');
        
        try {
            // Try to geocode both addresses
            const sourceCoords = await this.geocodeAddress(sourceInput.value);
            const destinationCoords = await this.geocodeAddress(destinationInput.value);
            
            if (!sourceCoords || !destinationCoords) {
                this.hideLoading();
                this.showNotification('Please enter correct locations. Unable to find one or both addresses.', 'error');
                this.displayRouteError();
                return;
            }
            
            // Clear existing markers
            this.clearAllMarkers();
            
            // Add route markers
            this.addRouteMarkers(sourceCoords[0], sourceCoords[1], destinationCoords[0], destinationCoords[1]);
            
            // Draw route path based on vehicle type
            this.drawRoutePathByVehicle(sourceCoords[0], sourceCoords[1], destinationCoords[0], destinationCoords[1], selectedVehicle);
            
            // Fit map to show the route
            const bounds = L.latLngBounds([sourceCoords, destinationCoords]);
            this.map.fitBounds(bounds, { padding: [80, 80], maxZoom: 15 });
            
            // Simulate route calculation delay
            setTimeout(() => {
                this.hideLoading();
                this.displayRouteResults(sourceCoords, destinationCoords, selectedVehicle, sourceInput.value, destinationInput.value);
            }, 2000);
            
        } catch (error) {
            this.hideLoading();
            console.error('Route calculation error:', error);
            this.showNotification('Route calculation failed. Please try again.', 'error');
            this.displayRouteError();
        }
    }
    
    drawRoutePathByVehicle(fromLat, fromLng, toLat, toLng, vehicleType) {
        // Create route path with different styling based on vehicle type
        const routeCoordinates = [
            [fromLat, fromLng],
            [fromLat + (toLat - fromLat) * 0.25, fromLng + (toLng - fromLng) * 0.25 + 0.003],
            [fromLat + (toLat - fromLat) * 0.5, fromLng + (toLng - fromLng) * 0.5 - 0.002],
            [fromLat + (toLat - fromLat) * 0.75, fromLng + (toLng - fromLng) * 0.75 + 0.001],
            [toLat, toLng]
        ];
        
        // Different styling for different vehicle types
        const vehicleStyles = {
            car: {
                color: '#2196F3',
                weight: 6,
                dashArray: '20, 10',
                opacity: 0.9
            },
            bike: {
                color: '#FF9800',
                weight: 5,
                dashArray: '15, 8',
                opacity: 0.9
            },
            cycle: {
                color: '#4CAF50',
                weight: 4,
                dashArray: '10, 5',
                opacity: 0.8
            },
            walking: {
                color: '#9C27B0',
                weight: 3,
                dashArray: '5, 10',
                opacity: 0.8
            }
        };
        
        const style = vehicleStyles[vehicleType] || vehicleStyles.car;
        
        // Draw background line for better visibility
        const backgroundLine = L.polyline(routeCoordinates, {
            color: '#FFFFFF',
            weight: style.weight + 2,
            opacity: 0.8
        }).addTo(this.map);
        
        // Draw main route line
        const routeLine = L.polyline(routeCoordinates, style).addTo(this.map);
        
        this.searchMarkers.push(backgroundLine, routeLine);
        
        // Add route info at midpoint
        const midPoint = [(fromLat + toLat) / 2, (fromLng + toLng) / 2];
        const distance = this.calculateDistance(fromLat, fromLng, toLat, toLng);
        const estimatedTime = this.calculateEstimatedTime(distance, vehicleType);
        
        const routeInfoMarker = L.marker(midPoint, {
            icon: L.divIcon({
                className: `route-info-marker ${vehicleType}`,
                html: `<div class="route-info-popup ${vehicleType}">
                    <div style="font-weight: bold;">${distance.toFixed(1)} km</div>
                    <div style="font-size: 0.8em;">~${estimatedTime} min</div>
                    <div style="font-size: 0.7em;">${vehicleType.toUpperCase()}</div>
                </div>`,
                iconSize: [90, 40],
                iconAnchor: [45, 20]
            })
        }).addTo(this.map);
        
        this.searchMarkers.push(routeInfoMarker);
    }
    
    calculateEstimatedTime(distance, vehicleType) {
        // Average speeds for different vehicle types (km/h)
        const averageSpeeds = {
            car: 30,      // City driving with traffic
            bike: 25,     // Motorcycle in city
            cycle: 15,    // Bicycle
            walking: 5    // Walking
        };
        
        const speed = averageSpeeds[vehicleType] || averageSpeeds.car;
        return Math.round((distance / speed) * 60); // Convert to minutes
    }
    
    calculateCarbonEmissions(distance, vehicleType) {
        // CO2 emissions per km for different vehicle types (kg)
        const emissionFactors = {
            car: 0.12,      // Average car emissions
            bike: 0.06,     // Motorcycle emissions
            cycle: 0,       // Zero emissions
            walking: 0      // Zero emissions
        };
        
        const emissions = distance * (emissionFactors[vehicleType] || 0);
        return emissions;
    }
    
    displayRouteResults(sourceCoords, destinationCoords, vehicleType, sourceName, destinationName) {
        const distance = this.calculateDistance(sourceCoords[0], sourceCoords[1], destinationCoords[0], destinationCoords[1]);
        const estimatedTime = this.calculateEstimatedTime(distance, vehicleType);
        const carbonEmissions = this.calculateCarbonEmissions(distance, vehicleType);
        const isEcoFriendly = vehicleType === 'cycle' || vehicleType === 'walking';
        
        const routeResultsContainer = document.getElementById('routeResults');
        
        routeResultsContainer.innerHTML = `
            <div class="route-result-card">
                <div class="route-header">
                    <div class="route-title">
                        <i class="fas fa-${this.getVehicleIcon(vehicleType)}"></i>
                        <h4>${this.getVehicleDisplayName(vehicleType)} Route</h4>
                        ${isEcoFriendly ? '<span class="eco-badge"><i class="fas fa-leaf"></i> 0 Emissions</span>' : ''}
                    </div>
                    <div class="route-from-to">
                        <span class="route-from">${sourceName}</span>
                        <i class="fas fa-arrow-right"></i>
                        <span class="route-to">${destinationName}</span>
                    </div>
                </div>
                
                <div class="route-stats">
                    <div class="stat-item">
                        <div class="stat-icon"><i class="fas fa-clock"></i></div>
                        <div class="stat-value">${estimatedTime} min</div>
                        <div class="stat-label">Estimated Time</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-icon"><i class="fas fa-route"></i></div>
                        <div class="stat-value">${distance.toFixed(1)} km</div>
                        <div class="stat-label">Distance</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-icon"><i class="fas fa-${isEcoFriendly ? 'leaf' : 'smog'}"></i></div>
                        <div class="stat-value">${isEcoFriendly ? '0' : carbonEmissions.toFixed(2)} kg</div>
                        <div class="stat-label">CO₂ Emissions</div>
                    </div>
                </div>
                
                ${isEcoFriendly ? `
                    <div class="eco-benefits">
                        <h5><i class="fas fa-award"></i> Eco Benefits</h5>
                        <ul>
                            <li><i class="fas fa-leaf"></i> Zero carbon emissions</li>
                            <li><i class="fas fa-heart"></i> Health & fitness benefits</li>
                            <li><i class="fas fa-coins"></i> Cost-effective travel</li>
                            ${vehicleType === 'walking' ? '<li><i class="fas fa-fire"></i> Burns ~' + Math.round(distance * 50) + ' calories</li>' : ''}
                        </ul>
                    </div>
                ` : `
                    <div class="emission-info">
                        <h5><i class="fas fa-info-circle"></i> Environmental Impact</h5>
                        <p>This journey will produce approximately <strong>${carbonEmissions.toFixed(2)} kg</strong> of CO₂ emissions.</p>
                        <p class="suggestion">💡 Consider cycling or walking for shorter distances to reduce your carbon footprint!</p>
                    </div>
                `}
                
                <div class="route-actions">
                    <button onclick="app.startNavigation()" class="btn btn-eco-primary">
                        <i class="fas fa-play"></i> Start Navigation
                    </button>
                    <button onclick="app.shareRoute()" class="btn btn-secondary">
                        <i class="fas fa-share"></i> Share Route
                    </button>
                    ${!isEcoFriendly ? `
                        <button onclick="app.suggestEcoAlternative()" class="btn btn-eco-secondary">
                            <i class="fas fa-leaf"></i> Eco Alternative
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
        
        routeResultsContainer.classList.remove('hidden');
        
        // Update carbon savings for eco-friendly choices
        if (isEcoFriendly) {
            const savedEmissions = this.calculateCarbonEmissions(distance, 'car'); // Compare to car
            this.addCarbonSavingsWithPoints(savedEmissions);
        }
        
        this.showNotification(`Route calculated! 🚗 ${distance.toFixed(1)}km in ~${estimatedTime} minutes`, 'success');
    }
    
    getVehicleIcon(vehicleType) {
        const icons = {
            car: 'car',
            bike: 'motorcycle',
            cycle: 'bicycle',
            walking: 'walking'
        };
        return icons[vehicleType] || 'car';
    }
    
    getVehicleDisplayName(vehicleType) {
        const names = {
            car: 'Car',
            bike: 'Motorcycle',
            cycle: 'Bicycle',
            walking: 'Walking'
        };
        return names[vehicleType] || 'Car';
    }
    
    displayRouteError() {
        const routeResultsContainer = document.getElementById('routeResults');
        
        routeResultsContainer.innerHTML = `
            <div class="route-error">
                <div class="error-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h4>Route Calculation Failed</h4>
                <p>We couldn't calculate a route with the provided locations.</p>
                <div class="error-suggestions">
                    <h5>Suggestions:</h5>
                    <ul>
                        <li>Check the spelling of the location names</li>
                        <li>Try using more specific addresses</li>
                        <li>Use landmarks or well-known places</li>
                        <li>Enable location services for better results</li>
                    </ul>
                </div>
                <div class="error-actions">
                    <button onclick="app.useCurrentLocationForRoute()" class="btn btn-eco-primary">
                        <i class="fas fa-location-arrow"></i> Use Current Location
                    </button>
                </div>
            </div>
        `;
        
        routeResultsContainer.classList.remove('hidden');
    }
    
    useCurrentLocationForRoute() {
        if (this.userLocation) {
            document.getElementById('routeSource').value = `Current Location (${this.userLocation[0].toFixed(4)}, ${this.userLocation[1].toFixed(4)})`;
        } else {
            this.requestUserLocation();
        }
    }
    
    startNavigation() {
        this.showNotification('Live navigation started! Follow the highlighted route. 🧭', 'success');
        // In a real app, this would start turn-by-turn navigation
    }
    
    shareRoute() {
        const vehicleType = document.querySelector('.vehicle-btn.active').dataset.vehicle;
        const source = document.getElementById('routeSource').value;
        const destination = document.getElementById('routeDestination').value;
        
        const shareText = `Check out this ${vehicleType} route from ${source} to ${destination} on Sustainable Transport! 🌱🚗`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Sustainable Transport Route',
                text: shareText,
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(shareText).then(() => {
                this.showNotification('Route details copied to clipboard! 📋', 'success');
            }).catch(() => {
                this.showNotification('Unable to share route. Please try again.', 'error');
            });
        }
    }
    
    suggestEcoAlternative() {
        // Switch to cycling option and recalculate
        document.querySelectorAll('.vehicle-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('.vehicle-btn[data-vehicle="cycle"]').classList.add('active');
        
        this.showNotification('Switched to eco-friendly cycling option! 🚴‍♀️🌱', 'success');
        this.calculateJourney();
    }
    
    getRouteIcon(type) {
        const icons = {
            'park': 'tree',
            'cycle-path': 'bicycle',
            'walking-trail': 'walking',
            'fitness': 'dumbbell'
        };
        return icons[type] || 'map-marker-alt';
    }
    
    async findWalkingCyclingRoute() {
        const destination = document.getElementById('routeDestination').value.trim();
        const activeRouteType = document.querySelector('.route-type-btn.active').dataset.type;
        
        if (!destination) {
            this.showNotification('Please enter a destination', 'warning');
            return;
        }
        
        // Hide info panel when starting new route search
        this.hideInfoPanel();
        
        this.showLoading(`Finding ${activeRouteType} route...`);
        
        try {
            // Try to geocode the destination
            const destinationCoords = await this.geocodeAddress(destination);
            
            if (!destinationCoords) {
                this.hideLoading();
                this.showNotification('Please enter the correct location. Unable to find the specified destination.', 'error');
                this.displayRouteError(destination);
                return;
            }
            
            // Get starting point (use current location if available)
            let startCoords;
            if (this.userLocation) {
                startCoords = this.userLocation;
            } else {
                // Default start location (Hitech City)
                startCoords = [17.4475, 78.3984];
                this.showNotification('Using default starting location. Enable location services for better results.', 'info');
            }
            
            // Clear existing markers
            this.clearAllMarkers();
            
            // Add route markers
            this.addRouteMarkers(startCoords[0], startCoords[1], destinationCoords[0], destinationCoords[1]);
            
            // Draw route path
            this.drawWalkingCyclingPath(startCoords[0], startCoords[1], destinationCoords[0], destinationCoords[1], activeRouteType);
            
            // Fit map to show the route
            const bounds = L.latLngBounds([startCoords, destinationCoords]);
            this.map.fitBounds(bounds, { padding: [80, 80], maxZoom: 15 });
            
            // Simulate route calculation delay
            setTimeout(() => {
                this.hideLoading();
                this.displayWalkingCyclingResults(startCoords, destinationCoords, activeRouteType, destination);
            }, 2000);
            
        } catch (error) {
            this.hideLoading();
            console.error('Route calculation error:', error);
            this.showNotification('Please enter the correct location. Route calculation failed.', 'error');
            this.displayRouteError(destination);
        }
    }
    
    displayRouteError(destination) {
        const routeDetails = document.getElementById('routeDetails');
        routeDetails.innerHTML = `
            <div class="route-error">
                <div class="error-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h4>Location Not Found</h4>
                <p>We couldn't find a route to "<strong>${destination}</strong>".</p>
                <div class="error-suggestions">
                    <h5>Suggestions:</h5>
                    <ul>
                        <li>Check the spelling of the location name</li>
                        <li>Try using a more specific address</li>
                        <li>Use landmarks or well-known places</li>
                        <li>Enable location services for better results</li>
                    </ul>
                </div>
                <div class="error-actions">
                    <button onclick="app.showPopularDestinations()" class="btn btn-eco-primary">
                        <i class="fas fa-map-marked-alt"></i> Show Popular Destinations
                    </button>
                </div>
            </div>
        `;
        routeDetails.classList.add('show');
    }
    
    showPopularDestinations() {
        const popularPlaces = [
            { name: 'Hitech City', coords: '17.4475,78.3984' },
            { name: 'Hussain Sagar Lake', coords: '17.4239,78.4738' },
            { name: 'University of Hyderabad', coords: '17.4569,78.3275' },
            { name: 'Apollo Hospital', coords: '17.4326,78.4071' }
        ];
        
        const routeDetails = document.getElementById('routeDetails');
        routeDetails.innerHTML = `
            <div class="popular-destinations">
                <h4><i class="fas fa-map-marked-alt"></i> Popular Destinations</h4>
                <p>Click on any destination to plan your route:</p>
                <div class="destinations-grid">
                    ${popularPlaces.map(place => `
                        <button class="destination-item" onclick="app.selectDestination('${place.name}', '${place.coords}')">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${place.name}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        routeDetails.classList.add('show');
    }
    
    selectDestination(name, coords) {
        document.getElementById('routeDestination').value = name;
        const [lat, lng] = coords.split(',').map(coord => parseFloat(coord));
        
        // Store coordinates for later use
        document.getElementById('routeDestination').dataset.lat = lat;
        document.getElementById('routeDestination').dataset.lng = lng;
        
        // Automatically search for route
        this.findWalkingCyclingRoute();
    }
    
    drawWalkingCyclingPath(fromLat, fromLng, toLat, toLng, routeType) {
        // Create route path with different styling based on route type
        const routeCoordinates = [
            [fromLat, fromLng],
            [fromLat + (toLat - fromLat) * 0.3, fromLng + (toLng - fromLng) * 0.3 + 0.002],
            [fromLat + (toLat - fromLat) * 0.7, fromLng + (toLng - fromLng) * 0.7 - 0.001],
            [toLat, toLng]
        ];
        
        // Different styling for walking vs cycling
        const pathStyle = {
            walking: {
                color: '#4CAF50',
                weight: 4,
                dashArray: '5, 10',
                opacity: 0.8
            },
            cycling: {
                color: '#2196F3',
                weight: 5,
                dashArray: '15, 5',
                opacity: 0.9
            }
        };
        
        const style = pathStyle[routeType] || pathStyle.walking;
        
        // Draw background line
        const backgroundLine = L.polyline(routeCoordinates, {
            color: '#FFFFFF',
            weight: style.weight + 2,
            opacity: 0.8
        }).addTo(this.map);
        
        // Draw main route line
        const routeLine = L.polyline(routeCoordinates, style).addTo(this.map);
        
        this.searchMarkers.push(backgroundLine, routeLine);
        
        // Add safety markers along the route
        this.addSafetyMarkers(routeCoordinates, routeType);
        
        // Add route info at midpoint
        const midPoint = [(fromLat + toLat) / 2, (fromLng + toLng) / 2];
        const distance = this.calculateDistance(fromLat, fromLng, toLat, toLng);
        const estimatedTime = this.calculateWalkingCyclingTime(distance, routeType);
        
        const routeInfoMarker = L.marker(midPoint, {
            icon: L.divIcon({
                className: 'route-info-marker',
                html: `<div class="route-info-popup ${routeType}">
                    <div style="font-weight: bold;">${distance.toFixed(1)} km</div>
                    <div style="font-size: 0.8em;">~${estimatedTime} min</div>
                    <div style="font-size: 0.7em;">${routeType.toUpperCase()}</div>
                </div>`,
                iconSize: [90, 40],
                iconAnchor: [45, 20]
            })
        }).addTo(this.map);
        
        this.searchMarkers.push(routeInfoMarker);
    }
    
    addSafetyMarkers(routeCoordinates, routeType) {
        // Add safety feature markers along the route
        const safetyFeatures = [
            { type: 'light', icon: 'lightbulb', name: 'Well-lit area' },
            { type: 'crossing', icon: 'traffic-light', name: 'Safe crossing' },
            { type: 'bike-lane', icon: 'road', name: 'Protected bike lane' },
            { type: 'park', icon: 'tree', name: 'Park area' }
        ];
        
        // Add 2-3 safety markers along the route
        for (let i = 1; i < routeCoordinates.length - 1; i++) {
            const coords = routeCoordinates[i];
            const feature = safetyFeatures[i % safetyFeatures.length];
            
            const safetyMarker = L.marker(coords, {
                icon: L.divIcon({
                    className: 'safety-marker',
                    html: `<div class="safety-icon ${feature.type}"><i class="fas fa-${feature.icon}"></i></div>`,
                    iconSize: [20, 20],
                    iconAnchor: [10, 20]
                })
            }).addTo(this.map);
            
            safetyMarker.bindPopup(`
                <div class="popup-content safety-popup">
                    <h5><i class="fas fa-shield-alt"></i> Safety Feature</h5>
                    <p><strong>${feature.name}</strong></p>
                </div>
            `);
            
            this.searchMarkers.push(safetyMarker);
        }
    }
    
    calculateWalkingCyclingTime(distance, routeType) {
        // Average speeds: walking 5 km/h, cycling 15 km/h
        const speeds = {
            walking: 5,
            cycling: 15
        };
        
        const speed = speeds[routeType] || speeds.walking;
        return Math.round((distance / speed) * 60); // Convert to minutes
    }
    
    displayWalkingCyclingResults(startCoords, destinationCoords, routeType, destination) {
        const distance = this.calculateDistance(startCoords[0], startCoords[1], destinationCoords[0], destinationCoords[1]);
        const estimatedTime = this.calculateWalkingCyclingTime(distance, routeType);
        const calories = this.calculateCaloriesBurned(distance, routeType);
        const carbonSaved = this.calculateCarbonSavings('active', estimatedTime);
        
        const routeDetails = document.getElementById('routeDetails');
        routeDetails.innerHTML = `
            <div class="route-results">
                <div class="route-header">
                    <h4><i class="fas fa-${routeType === 'walking' ? 'walking' : 'bicycle'}"></i> ${routeType.charAt(0).toUpperCase() + routeType.slice(1)} Route to ${destination}</h4>
                </div>
                
                <div class="route-stats-grid">
                    <div class="stat-item distance">
                        <div class="stat-icon"><i class="fas fa-route"></i></div>
                        <div class="stat-value">${distance.toFixed(1)} km</div>
                        <div class="stat-label">Distance</div>
                    </div>
                    <div class="stat-item time">
                        <div class="stat-icon"><i class="fas fa-clock"></i></div>
                        <div class="stat-value">${estimatedTime} min</div>
                        <div class="stat-label">Est. Time</div>
                    </div>
                    <div class="stat-item calories">
                        <div class="stat-icon"><i class="fas fa-fire"></i></div>
                        <div class="stat-value">${calories}</div>
                        <div class="stat-label">Calories</div>
                    </div>
                    <div class="stat-item carbon">
                        <div class="stat-icon"><i class="fas fa-leaf"></i></div>
                        <div class="stat-value">${carbonSaved.toFixed(1)} kg</div>
                        <div class="stat-label">CO₂ Saved</div>
                    </div>
                </div>
                
                <div class="safety-features">
                    <h5><i class="fas fa-shield-alt"></i> Safety Features</h5>
                    <ul>
                        <li><i class="fas fa-lightbulb"></i> Well-lit pathways</li>
                        <li><i class="fas fa-traffic-light"></i> Safe crossings</li>
                        ${routeType === 'cycling' ? '<li><i class="fas fa-road"></i> Protected bike lanes</li>' : ''}
                        <li><i class="fas fa-tree"></i> Green spaces along route</li>
                    </ul>
                </div>
                
                <div class="route-actions">
                    <button onclick="app.startNavigation()" class="btn btn-eco-primary start-navigation">
                        <i class="fas fa-play"></i> Start Navigation
                    </button>
                    <button onclick="app.shareRoute()" class="btn btn-secondary">
                        <i class="fas fa-share"></i> Share Route
                    </button>
                </div>
            </div>
        `;
        
        routeDetails.classList.add('show');
        
        // Update carbon savings with points
        this.addCarbonSavingsWithPoints(carbonSaved);
        
        this.showNotification(`${routeType.charAt(0).toUpperCase() + routeType.slice(1)} route found! 🌱`, 'success');
    }
    
    calculateCaloriesBurned(distance, routeType) {
        // Approximate calories burned per km
        const caloriesPerKm = {
            walking: 50,
            cycling: 30
        };
        
        const calories = Math.round(distance * (caloriesPerKm[routeType] || caloriesPerKm.walking));
        return calories;
    }
    
    startNavigation() {
        this.showNotification('Live navigation started! Follow the highlighted route. 🧭', 'success');
        // In a real app, this would start turn-by-turn navigation
    }
    
    shareRoute() {
        const routeType = document.querySelector('.route-type-btn.active').dataset.type;
        const destination = document.getElementById('routeDestination').value;
        
        // Create shareable text
        const shareText = `Check out this ${routeType} route to ${destination} on Sustainable Transport! 🌱🚶‍♂️🚴‍♀️`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Sustainable Transport Route',
                text: shareText,
                url: window.location.href
            });
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                this.showNotification('Route details copied to clipboard! 📋', 'success');
            }).catch(() => {
                this.showNotification('Unable to share route. Please try again.', 'error');
            });
        }
    }
    
    planRouteToLocation(lat, lng, name) {
        document.getElementById('routeDestination').value = name;
        document.getElementById('routeDestination').dataset.lat = lat;
        document.getElementById('routeDestination').dataset.lng = lng;
        this.findWalkingCyclingRoute();
    }
    
    showCarpool() {
        document.getElementById('carpoolPanel').classList.remove('hidden');
        this.loadCarpoolData();
    }
    
    loadCarpoolData() {
        // Add carpool user markers
        this.sampleData.carpoolUsers.forEach(user => {
            const marker = L.marker([user.lat, user.lng], {
                icon: L.divIcon({
                    className: 'carpool-marker',
                    html: `<div class="carpool-avatar"><i class="fas fa-user"></i></div>`,
                    iconSize: [35, 35],
                    iconAnchor: [17, 35]
                })
            }).addTo(this.map);
            
            marker.bindPopup(`
                <div class="popup-content carpool-popup">
                    <h4><i class="fas fa-user"></i> ${user.name}</h4>
                    <div class="user-info">
                        <p><strong>Rating:</strong> <span class="rating">${user.rating} ⭐</span></p>
                        <p><strong>Available seats:</strong> ${user.seats}</p>
                        <p><strong>Going to:</strong> ${user.destination}</p>
                    </div>
                    <div class="popup-actions">
                        <button onclick="app.joinRide('${user.id}')" class="btn btn-eco-primary btn-sm">
                            <i class="fas fa-plus"></i> Join Ride
                        </button>
                    </div>
                </div>
            `);
            
            this.searchMarkers.push(marker);
        });
    }
    
    joinRide(userId) {
        this.showNotification('Ride request sent! The driver will be notified.', 'success');
        // Update carbon savings with points
        this.addCarbonSavingsWithPoints(3.2);
    }
    
    async findCarpool() {
        const destination = document.getElementById('carpoolDestination').value.trim();
        const time = document.getElementById('carpoolTime').value;
        
        if (!destination) {
            this.showNotification('Please enter your destination', 'warning');
            return;
        }
        
        // Hide info panel when starting new carpool search
        this.hideInfoPanel();
        
        this.showLoading('Finding carpool rides...');
        
        try {
            // Try to geocode the destination
            const destinationCoords = await this.geocodeAddress(destination);
            
            if (!destinationCoords) {
                this.hideLoading();
                this.showNotification('Please enter the correct location. Unable to find the specified destination.', 'error');
                this.displayCarpoolError(destination);
                return;
            }
            
            // Update the sample carpool data with Indian locations and updated coordinates
            const updatedCarpoolUsers = [
                { 
                    id: 1, 
                    name: 'Rajesh Kumar', 
                    rating: 4.8, 
                    seats: 2, 
                    lat: 17.4475, 
                    lng: 78.3984, 
                    destination: 'Hitech City',
                    departureTime: this.getFormattedTime(time),
                    fare: '₹150',
                    distance: '12 km',
                    eta: '25 min'
                },
                { 
                    id: 2, 
                    name: 'Priya Sharma', 
                    rating: 4.9, 
                    seats: 1, 
                    lat: 17.2403, 
                    lng: 78.4294, 
                    destination: 'Airport',
                    departureTime: this.getFormattedTime(time),
                    fare: '₹200',
                    distance: '18 km',
                    eta: '35 min'
                },
                { 
                    id: 3, 
                    name: 'Arjun Reddy', 
                    rating: 4.7, 
                    seats: 3, 
                    lat: 17.4569, 
                    lng: 78.3275, 
                    destination: 'University',
                    departureTime: this.getFormattedTime(time),
                    fare: '₹80',
                    distance: '8 km',
                    eta: '18 min'
                },
                { 
                    id: 4, 
                    name: 'Sneha Patel', 
                    rating: 4.6, 
                    seats: 2, 
                    lat: 17.4326, 
                    lng: 78.4071, 
                    destination: 'Apollo Hospital',
                    departureTime: this.getFormattedTime(time),
                    fare: '₹120',
                    distance: '10 km',
                    eta: '22 min'
                }
            ];
            
            // Clear existing markers
            this.clearAllMarkers();
            
            // Add destination marker
            this.addRouteMarkers(
                this.userLocation ? this.userLocation[0] : 17.4475,
                this.userLocation ? this.userLocation[1] : 78.3984,
                destinationCoords[0],
                destinationCoords[1]
            );
            
            // Add carpool user markers
            this.loadCarpoolRideMarkers(updatedCarpoolUsers);
            
            // Fit map to show destination and nearby rides
            const bounds = L.latLngBounds([
                [this.userLocation ? this.userLocation[0] : 17.4475, this.userLocation ? this.userLocation[1] : 78.3984],
                destinationCoords
            ]);
            this.map.fitBounds(bounds, { padding: [80, 80], maxZoom: 14 });
            
            // Simulate API delay
            setTimeout(() => {
                this.hideLoading();
                this.displayCarpoolResults(updatedCarpoolUsers, destination, time);
            }, 2000);
            
        } catch (error) {
            this.hideLoading();
            console.error('Carpool search error:', error);
            this.showNotification('Please enter the correct location. Carpool search failed.', 'error');
            this.displayCarpoolError(destination);
        }
    }
    
    getFormattedTime(timeOption) {
        const now = new Date();
        let departureTime;
        
        switch(timeOption) {
            case 'now':
                departureTime = 'Now';
                break;
            case '30min':
                departureTime = new Date(now.getTime() + 30 * 60000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                break;
            case '1hour':
                departureTime = new Date(now.getTime() + 60 * 60000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                break;
            case 'later':
                departureTime = 'Later today';
                break;
            default:
                departureTime = 'Now';
        }
        
        return departureTime;
    }
    
    displayCarpoolError(destination) {
        const carpoolResults = document.getElementById('carpoolResults');
        carpoolResults.innerHTML = `
            <div class="carpool-error">
                <div class="error-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h4>Location Not Found</h4>
                <p>We couldn't find carpool rides to "<strong>${destination}</strong>".</p>
                <div class="error-suggestions">
                    <h5>Suggestions:</h5>
                    <ul>
                        <li>Check the spelling of the destination</li>
                        <li>Try using a landmark or well-known location</li>
                        <li>Use specific area names like "Hitech City" or "Airport"</li>
                        <li>Try selecting from popular destinations below</li>
                    </ul>
                </div>
                <div class="error-actions">
                    <button onclick="app.showCarpoolDestinations()" class="btn btn-eco-primary">
                        <i class="fas fa-map-marked-alt"></i> Popular Destinations
                    </button>
                </div>
            </div>
        `;
    }
    
    showCarpoolDestinations() {
        const popularDestinations = [
            { name: 'Hitech City', desc: 'IT Hub' },
            { name: 'Airport', desc: 'Rajiv Gandhi International' },
            { name: 'University', desc: 'University of Hyderabad' },
            { name: 'Apollo Hospital', desc: 'Medical Center' },
            { name: 'Hussain Sagar', desc: 'Lake & Tourist Area' },
            { name: 'Railway Station', desc: 'Secunderabad Station' }
        ];
        
        const carpoolResults = document.getElementById('carpoolResults');
        carpoolResults.innerHTML = `
            <div class="popular-destinations">
                <h4><i class="fas fa-map-marked-alt"></i> Popular Carpool Destinations</h4>
                <p>Click on any destination to search for rides:</p>
                <div class="destinations-grid">
                    ${popularDestinations.map(dest => `
                        <button class="destination-item" onclick="app.selectCarpoolDestination('${dest.name}')">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <span class="dest-name">${dest.name}</span>
                                <span class="dest-desc">${dest.desc}</span>
                            </div>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    selectCarpoolDestination(destination) {
        document.getElementById('carpoolDestination').value = destination;
        this.findCarpool();
    }
    
    loadCarpoolRideMarkers(carpoolUsers) {
        carpoolUsers.forEach(user => {
            const marker = L.marker([user.lat, user.lng], {
                icon: L.divIcon({
                    className: 'carpool-ride-marker',
                    html: `<div class="carpool-avatar"><i class="fas fa-car"></i></div>`,
                    iconSize: [35, 35],
                    iconAnchor: [17, 35]
                })
            }).addTo(this.map);
            
            marker.bindPopup(`
                <div class="popup-content carpool-popup">
                    <h4><i class="fas fa-user"></i> ${user.name}</h4>
                    <div class="ride-info">
                        <p><strong>Going to:</strong> ${user.destination}</p>
                        <p><strong>Rating:</strong> <span class="rating">${user.rating} ⭐</span></p>
                        <p><strong>Available seats:</strong> ${user.seats}</p>
                        <p><strong>Departure:</strong> ${user.departureTime}</p>
                        <p><strong>Fare:</strong> <span class="fare">${user.fare}</span></p>
                    </div>
                    <div class="popup-actions">
                        <button onclick="app.requestRide('${user.id}', '${user.name}')" class="btn btn-eco-primary btn-sm">
                            <i class="fas fa-plus"></i> Request Ride
                        </button>
                    </div>
                </div>
            `);
            
            this.searchMarkers.push(marker);
        });
    }
    
    displayCarpoolResults(carpoolUsers, destination, time) {
        const carpoolResults = document.getElementById('carpoolResults');
        
        carpoolResults.innerHTML = `
            <div class="carpool-results-container">
                <div class="results-header">
                    <h4><i class="fas fa-users"></i> Available Rides to ${destination}</h4>
                    <p class="results-info">${carpoolUsers.length} rides found for ${this.getFormattedTime(time)}</p>
                </div>
                
                <div class="carpool-rides">
                    ${carpoolUsers.map(user => `
                        <div class="carpool-ride-card" data-user-id="${user.id}">
                            <div class="ride-header">
                                <div class="driver-info">
                                    <div class="driver-avatar">
                                        <i class="fas fa-user-circle"></i>
                                    </div>
                                    <div class="driver-details">
                                        <h5>${user.name}</h5>
                                        <div class="rating">${user.rating} ⭐ (${Math.floor(Math.random() * 50 + 20)} rides)</div>
                                    </div>
                                </div>
                                <div class="ride-fare">
                                    <span class="fare-amount">${user.fare}</span>
                                    <span class="per-person">per person</span>
                                </div>
                            </div>
                            
                            <div class="ride-details">
                                <div class="detail-item">
                                    <i class="fas fa-map-marker-alt"></i>
                                    <span>Going to: <strong>${user.destination}</strong></span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-clock"></i>
                                    <span>Departure: <strong>${user.departureTime}</strong></span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-users"></i>
                                    <span>Available seats: <strong>${user.seats}</strong></span>
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-route"></i>
                                    <span>${user.distance} • ${user.eta}</span>
                                </div>
                            </div>
                            
                            <div class="ride-benefits">
                                <div class="benefit-item">
                                    <i class="fas fa-leaf"></i>
                                    <span>~${this.calculateCarpoolCarbonSavings(user.distance)} kg CO₂ saved</span>
                                </div>
                                <div class="benefit-item">
                                    <i class="fas fa-dollar-sign"></i>
                                    <span>Split fuel costs</span>
                                </div>
                            </div>
                            
                            <div class="ride-actions">
                                <button onclick="app.viewRideDetails('${user.id}')" class="btn btn-secondary ride-details-btn">
                                    <i class="fas fa-info-circle"></i> Details
                                </button>
                                <button onclick="app.requestRide('${user.id}', '${user.name}')" class="btn btn-eco-primary request-ride-btn">
                                    <i class="fas fa-plus"></i> Request Ride
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="carpool-tips">
                    <h5><i class="fas fa-lightbulb"></i> Carpool Tips</h5>
                    <ul>
                        <li>Confirm pickup location and time with the driver</li>
                        <li>Share your trip with friends for safety</li>
                        <li>Be punctual for your scheduled ride</li>
                        <li>Rate your experience to help the community</li>
                    </ul>
                </div>
            </div>
        `;
        
        this.showNotification(`Found ${carpoolUsers.length} available rides! 🚗`, 'success');
    }
    
    calculateCarpoolCarbonSavings(distance) {
        // Estimate carbon savings from carpooling vs individual driving
        const distanceKm = parseFloat(distance);
        return (distanceKm * 0.12).toFixed(1); // Approximate CO2 savings in kg
    }
    
    requestRide(userId, driverName) {
        this.showLoading('Sending ride request...');
        
        // Simulate request processing
        setTimeout(() => {
            this.hideLoading();
            this.showNotification(`Ride request sent to ${driverName}! You'll be notified when they respond. 📱`, 'success');
            
            // Update carbon savings with points
            this.addCarbonSavingsWithPoints(2.8);
            
            // Show confirmation details
            this.showRideRequestConfirmation(userId, driverName);
        }, 1500);
    }
    
    showRideRequestConfirmation(userId, driverName) {
        const requestId = 'REQ' + Date.now().toString().slice(-6);
        
        this.showInfoPanel({
            title: 'Ride Request Sent',
            content: [
                { label: 'Request ID', value: requestId },
                { label: 'Driver', value: driverName },
                { label: 'Status', value: 'Pending Response' },
                { label: 'Expected Response', value: 'Within 5 minutes' },
                { label: 'Next Steps', value: 'Driver will contact you if accepted' }
            ]
        });
    }
    
    viewRideDetails(userId) {
        const user = this.sampleData.carpoolUsers.find(u => u.id == userId);
        if (user) {
            this.showInfoPanel({
                title: `Ride with ${user.name}`,
                content: [
                    { label: 'Driver Rating', value: `${user.rating} ⭐` },
                    { label: 'Available Seats', value: user.seats },
                    { label: 'Vehicle Type', value: 'Sedan (AC)' },
                    { label: 'Total Rides', value: Math.floor(Math.random() * 50 + 20) },
                    { label: 'Safety Features', value: 'Verified ID, GPS Tracking' },
                    { label: 'Payment', value: 'Cash or Digital' }
                ]
            });
        }
    }
    
    showEVStations() {
        document.getElementById('evStationsPanel').classList.remove('hidden');
        this.loadEVStationData();
    }
    
    loadEVStationData() {
        // Add EV station markers
        this.sampleData.evStations.forEach(station => {
            const isAvailable = station.available > 0;
            const marker = L.marker([station.lat, station.lng], {
                icon: L.divIcon({
                    className: `ev-marker ${isAvailable ? 'available' : 'full'}`,
                    html: '<i class="fas fa-charging-station"></i>',
                    iconSize: [30, 30],
                    iconAnchor: [15, 30]
                })
            }).addTo(this.map);
            
            marker.bindPopup(`
                <div class="popup-content ev-popup">
                    <h4><i class="fas fa-charging-station"></i> ${station.name}</h4>
                    <div class="station-info">
                        <p><strong>Available:</strong> ${station.available}/${station.total} ports</p>
                        <p><strong>Type:</strong> ${station.type.charAt(0).toUpperCase() + station.type.slice(1)} charging</p>
                        <p><strong>Status:</strong> 
                            <span class="status ${isAvailable ? 'available' : 'full'}">
                                ${isAvailable ? 'Available' : 'Full'}
                            </span>
                        </p>
                        <p><strong>Address:</strong> ${station.address}</p>
                        <p><strong>Distance:</strong> ${station.distance} (${station.estimatedTime})</p>
                    </div>
                    <div class="popup-actions">
                        <button onclick="app.navigateToStation('${station.id}')" class="btn btn-eco-primary btn-sm">
                            <i class="fas fa-route"></i> Navigate
                        </button>
                    </div>
                </div>
            `);
            
            this.searchMarkers.push(marker);
        });
        
        this.displayEVStationsList();
    }
    
    displayEVStationsList() {
        const container = document.getElementById('evStationsList');
        container.innerHTML = this.sampleData.evStations.map(station => {
            const isAvailable = station.available > 0;
            return `
                <div class="ev-station-item ${isAvailable ? 'available' : 'full'}">
                    <div class="station-header">
                        <h4>${station.name}</h4>
                        <span class="status-badge ${isAvailable ? 'available' : 'full'}">
                            ${isAvailable ? 'Available' : 'Full'}
                        </span>
                    </div>
                    <div class="station-details">
                        <p><i class="fas fa-plug"></i> ${station.available}/${station.total} ports available</p>
                        <p><i class="fas fa-bolt"></i> ${station.type.charAt(0).toUpperCase() + station.type.slice(1)} charging</p>
                        <p><i class="fas fa-clock"></i> ${isAvailable ? 'No wait' : '~15 min wait'}</p>
                        <p><i class="fas fa-map-marker-alt"></i> ${station.address}</p>
                        <p><i class="fas fa-route"></i> ${station.distance} away (${station.estimatedTime})</p>
                    </div>
                    <button onclick="app.navigateToStation('${station.id}')" class="btn btn-eco-primary btn-sm">
                        <i class="fas fa-route"></i> Navigate
                    </button>
                </div>
            `;
        }).join('');
    }
    
    showRewards() {
        document.getElementById('rewardsPanel').classList.remove('hidden');
        this.updateRewardsDisplay();
        
        // Initialize scratch cards display
        setTimeout(() => {
            this.updateScratchCardsDisplay();
        }, 100);
    }
    
    updateRewardsDisplay() {
        // Update carbon total in rewards panel
        const carbonAmount = document.querySelector('#rewardsPanel .carbon-amount');
        if (carbonAmount) {
            carbonAmount.textContent = `${this.carbonSavings.total} kg CO₂`;
        }
        
        // Update points earned from carbon savings (10 points per kg CO2 saved)
        const pointsEarned = document.querySelector('.points-earned');
        if (pointsEarned) {
            const earnedFromCarbon = Math.floor(this.carbonSavings.total * 10);
            pointsEarned.textContent = `+${earnedFromCarbon} points earned`;
        }
        
        // Update eco points and coins
        const pointsAmount = document.querySelector('#rewardsPanel .points-amount');
        if (pointsAmount) {
            pointsAmount.textContent = `${this.ecoPoints} points`;
        }
        
        const coinsAmount = document.querySelector('.coins-amount');
        if (coinsAmount) {
            coinsAmount.textContent = `${this.coinsBalance} coins`;
        }
        
        // Update level info
        const levelInfo = document.querySelector('#rewardsPanel .level-info');
        if (levelInfo) {
            const levelTitle = this.getLevelTitle(this.userLevel);
            levelInfo.textContent = `Level ${this.userLevel} - ${levelTitle}`;
        }
        
        // Update level badge
        const levelNumber = document.querySelector('.level-number');
        const levelTitle = document.querySelector('.level-title');
        if (levelNumber && levelTitle) {
            levelNumber.textContent = this.userLevel;
            levelTitle.textContent = this.getLevelTitle(this.userLevel);
        }
        
        // Update next level info
        this.updateNextLevelInfo();
        
        // Update level progress
        this.updateLevelProgress();
        
        // Update scratch cards display
        this.updateScratchCardsDisplay();
    }
    
    getLevelTitle(level) {
        // Find the appropriate title for the level
        const titles = this.levelSystem.levelTitles;
        
        // Get exact match or closest lower level with a title
        let closestLevel = 1;
        for (const titleLevel in titles) {
            const num = parseInt(titleLevel);
            if (num <= level && num > closestLevel) {
                closestLevel = num;
            }
        }
        
        return titles[closestLevel] || 'Eco Beginner';
    }
    
    calculateLevelCost(level) {
        // Level n costs: 50 + (n-1) * 10
        return this.levelSystem.baseCost + (level - 1) * this.levelSystem.costIncrement;
    }
    
    updateNextLevelInfo() {
        const nextLevel = this.userLevel + 1;
        const nextLevelTitle = this.getLevelTitle(nextLevel);
        const unlockCost = this.calculateLevelCost(nextLevel);
        
        // Update next level display
        const nextLevelInfo = document.querySelector('.next-level-info h5');
        if (nextLevelInfo) {
            nextLevelInfo.textContent = `Unlock Level ${nextLevel} - ${nextLevelTitle}`;
        }
        
        const unlockCostSpan = document.querySelector('.unlock-cost span');
        if (unlockCostSpan) {
            unlockCostSpan.innerHTML = `Cost: <strong>${unlockCost} coins</strong>`;
        }
        
        // Enable/disable unlock button based on available coins
        const unlockBtn = document.getElementById('unlockLevelBtn');
        if (unlockBtn) {
            if (this.coinsBalance >= unlockCost && this.userLevel < this.maxLevel) {
                unlockBtn.disabled = false;
                unlockBtn.innerHTML = '<i class="fas fa-unlock"></i> Unlock Level';
                unlockBtn.classList.remove('disabled');
            } else {
                unlockBtn.disabled = true;
                if (this.userLevel >= this.maxLevel) {
                    unlockBtn.innerHTML = '<i class="fas fa-crown"></i> Max Level';
                } else {
                    unlockBtn.innerHTML = '<i class="fas fa-lock"></i> Insufficient Coins';
                }
                unlockBtn.classList.add('disabled');
            }
        }
    }
    
    updateLevelProgress() {
        // Calculate progress towards next level (simulated based on carbon savings)
        const progressPercentage = (this.carbonSavings.total % 10) * 10; // Example calculation
        
        const progressFill = document.querySelector('.level-progress-bar .progress-fill');
        const progressText = document.querySelector('.progress-text');
        
        if (progressFill && progressText) {
            progressFill.style.width = `${progressPercentage}%`;
            progressText.textContent = `${Math.round(progressPercentage)}% to Level ${this.userLevel + 1}`;
        }
    }
    
    unlockNextLevel() {
        const nextLevel = this.userLevel + 1;
        const unlockCost = this.calculateLevelCost(nextLevel);
        
        if (this.coinsBalance >= unlockCost && this.userLevel < this.maxLevel) {
            // Deduct coins and increase level
            this.coinsBalance -= unlockCost;
            this.userLevel = nextLevel;
            
            // Show level up celebration
            this.showLevelUpCelebration(nextLevel);
            
            // Check if this level unlocks a scratch card
            const unlocksScratchCard = this.levelSystem.scratchCardLevels.includes(nextLevel);
            
            if (unlocksScratchCard) {
                // Add scratch card to collection
                this.addScratchCard(nextLevel);
                
                // Show scratch card unlock message after level up animation
                setTimeout(() => {
                    this.showScratchCardUnlockMessage();
                    
                    // Auto-open scratch card modal after celebration
                    setTimeout(() => {
                        this.openScratchCardModal();
                    }, 2000);
                }, 1500);
            }
            
            // Update display
            this.updateRewardsDisplay();
            
        } else {
            if (this.userLevel >= this.maxLevel) {
                this.showNotification('🏆 You have reached the maximum level!', 'info');
            } else {
                this.showNotification(`❌ Insufficient coins. You need ${unlockCost} coins to unlock Level ${nextLevel}.`, 'error');
            }
        }
    }
    
    addLevelUpCelebration() {
        // Add visual celebration effect (simple animation)
        const rewardsPanel = document.getElementById('rewardsPanel');
        if (rewardsPanel) {
            rewardsPanel.classList.add('level-up-celebration');
            setTimeout(() => {
                rewardsPanel.classList.remove('level-up-celebration');
            }, 2000);
        }
    }
    
    addCarbonSavingsWithPoints(carbonSaved) {
        // Add carbon savings and calculate points
        this.carbonSavings.today += carbonSaved;
        this.carbonSavings.total += carbonSaved;
        
        // Award points (10 points per 1 km of carbon saved)
        const pointsEarned = Math.floor(carbonSaved * 10);
        this.ecoPoints += pointsEarned;
        this.coinsBalance += pointsEarned; // Points can be spent as coins
        
        // Update carbon display
        this.updateCarbonDisplay();
        
        // Show points notification
        if (pointsEarned > 0) {
            this.showNotification(`🌱 +${pointsEarned} points earned from ${carbonSaved.toFixed(1)}kg CO₂ saved!`, 'success');
        }
        
        // Update rewards display if panel is open
        if (!document.getElementById('rewardsPanel').classList.contains('hidden')) {
            this.updateRewardsDisplay();
        }
    }
    
    // Scratch Card Methods
    addScratchCard(level) {
        const reward = this.scratchCardRewards[Math.floor(Math.random() * this.scratchCardRewards.length)];
        const scratchCard = {
            id: Date.now(),
            level: level,
            reward: reward,
            claimed: false,
            createdAt: new Date()
        };
        
        this.scratchCards.push(scratchCard);
        this.updateScratchCardsDisplay();
    }
    
    showLevelUpCelebration(level) {
        const celebration = document.getElementById('levelUpCelebration');
        const message = document.getElementById('levelUpMessage');
        const levelTitle = this.getLevelTitle(level);
        
        if (celebration && message) {
            message.textContent = `Congratulations! You've reached Level ${level} - ${levelTitle}!`;
            celebration.classList.remove('hidden');
            
            // Auto-hide after 3 seconds
            setTimeout(() => {
                celebration.classList.add('hidden');
            }, 3000);
        }
    }
    
    showScratchCardUnlockMessage() {
        const unlockMessage = document.getElementById('scratchCardUnlock');
        if (unlockMessage) {
            unlockMessage.classList.remove('hidden');
        }
        
        // Show notification
        this.showNotification('🎉 Yay! You\'ve won a Scratch Card!', 'success');
    }
    
    openScratchCardModal() {
        const modal = document.getElementById('scratchCardModal');
        const scratchCard = document.getElementById('scratchCard');
        const reward = document.querySelector('.scratch-reward');
        const claimBtn = document.getElementById('claimScratchReward');
        
        if (modal && scratchCard) {
            // Reset scratch card state
            scratchCard.classList.remove('scratched');
            reward.classList.add('hidden');
            claimBtn.classList.add('hidden');
            
            // Set current reward
            const currentScratchCard = this.scratchCards.find(card => !card.claimed);
            if (currentScratchCard) {
                this.currentScratchCard = currentScratchCard;
            }
            
            modal.classList.remove('hidden');
            
            // Add modal animation
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        }
    }
    
    closeScratchCardModal() {
        const modal = document.getElementById('scratchCardModal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('show');
        }
    }
    
    scratchCard() {
        if (this.isScratching) return;
        
        this.isScratching = true;
        const scratchCard = document.getElementById('scratchCard');
        const reward = document.querySelector('.scratch-reward');
        const claimBtn = document.getElementById('claimScratchReward');
        const rewardTitle = document.getElementById('scratchRewardTitle');
        const rewardDescription = document.getElementById('scratchRewardDescription');
        const rewardIcon = document.querySelector('.reward-icon');
        
        if (scratchCard && this.currentScratchCard) {
            // Animate scratching
            scratchCard.classList.add('scratching');
            
            setTimeout(() => {
                // Reveal reward
                scratchCard.classList.add('scratched');
                reward.classList.remove('hidden');
                claimBtn.classList.remove('hidden');
                
                // Update reward display
                const cardReward = this.currentScratchCard.reward;
                rewardTitle.textContent = cardReward.title;
                rewardDescription.textContent = cardReward.description;
                rewardIcon.className = `${cardReward.icon} reward-icon`;
                
                // Play celebration sound (if available)
                this.playCelebrationSound();
                
                scratchCard.classList.remove('scratching');
            }, 1500);
        }
    }
    
    claimScratchReward() {
        if (!this.currentScratchCard) return;
        
        const reward = this.currentScratchCard.reward;
        
        // Apply reward
        switch (reward.type) {
            case 'points':
                this.ecoPoints += reward.value;
                this.coinsBalance += reward.value;
                this.showNotification(`💰 +${reward.value} points claimed!`, 'success');
                break;
            case 'discount':
                // Store discount for next ride
                this.activeDiscounts = this.activeDiscounts || [];
                this.activeDiscounts.push({
                    type: 'transport',
                    value: reward.value,
                    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
                });
                this.showNotification(`🏷️ ${reward.value}% discount applied!`, 'success');
                break;
            case 'coupon':
                this.activeCoupons = this.activeCoupons || [];
                this.activeCoupons.push({
                    type: reward.value,
                    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
                });
                this.showNotification(`🎟️ ${reward.title} coupon added!`, 'success');
                break;
            case 'special':
                if (reward.value === 'double_points') {
                    this.doublePointsUntil = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
                    this.showNotification('🔥 Double points activated for 24h!', 'success');
                }
                break;
        }
        
        // Mark as claimed
        this.currentScratchCard.claimed = true;
        
        // Update displays
        this.updateRewardsDisplay();
        this.updateScratchCardsDisplay();
        
        // Close modal
        this.closeScratchCardModal();
    }
    
    updateScratchCardsDisplay() {
        const scratchCardsList = document.getElementById('scratchCardsList');
        const nextScratchLevel = document.getElementById('nextScratchLevel');
        const scratchProgressFill = document.getElementById('scratchProgressFill');
        const scratchProgressText = document.getElementById('scratchProgressText');
        
        if (scratchCardsList) {
            const unclaimedCards = this.scratchCards.filter(card => !card.claimed);
            
            if (unclaimedCards.length === 0) {
                scratchCardsList.innerHTML = `
                    <div class="no-scratch-cards">
                        <i class="fas fa-gift-card"></i>
                        <p>No scratch cards available. Reach milestone levels to unlock them!</p>
                    </div>
                `;
            } else {
                scratchCardsList.innerHTML = unclaimedCards.map(card => `
                    <div class="scratch-card-item" onclick="app.openScratchCardModal()">
                        <div class="card-header">
                            <i class="fas fa-gift"></i>
                            <span>Level ${card.level} Reward</span>
                        </div>
                        <div class="card-body">
                            <p>Scratch to reveal bonus!</p>
                            <button class="btn btn-eco-primary btn-sm">
                                <i class="fas fa-hand-pointer"></i> Scratch Now
                            </button>
                        </div>
                    </div>
                `).join('');
            }
        }
        
        // Update next scratch card progress
        if (nextScratchLevel && scratchProgressFill && scratchProgressText) {
            const nextMilestone = this.levelSystem.scratchCardLevels.find(level => level > this.userLevel);
            
            if (nextMilestone) {
                nextScratchLevel.textContent = nextMilestone;
                const levelsToGo = nextMilestone - this.userLevel;
                const progressPercent = ((5 - levelsToGo) / 5) * 100;
                
                scratchProgressFill.style.width = `${Math.max(0, progressPercent)}%`;
                scratchProgressText.textContent = `${levelsToGo} more level${levelsToGo !== 1 ? 's' : ''} to go!`;
            } else {
                nextScratchLevel.textContent = '100';
                scratchProgressFill.style.width = '100%';
                scratchProgressText.textContent = 'Max level reached!';
            }
        }
    }
    
    playCelebrationSound() {
        // Simple celebration sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2); // G5
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            // Fallback: no sound if Web Audio API is not supported
            console.log('Web Audio API not supported');
        }
    }
    
    navigateToStation(stationId) {
        const station = this.sampleData.evStations.find(s => s.id == stationId);
            
        if (!station) {
            this.showNotification('Station not found', 'error');
            return;
        }
    
        // Hide info panel when starting navigation
        this.hideInfoPanel();
            
        this.showLoading('Finding best route to charging station...');
            
        // Simulate route calculation
        setTimeout(() => {
            this.hideLoading();
                
            // Center map on the station with appropriate zoom
            this.map.setView([station.lat, station.lng], 17);
                
            // Clear existing route if any
            if (this.routingControl) {
                this.map.removeControl(this.routingControl);
                this.routingControl = null;
            }
                
            // Get user location or use default start point
            const startPoint = this.userLocation ? [this.userLocation.lat, this.userLocation.lng] : [17.4065, 78.4772];
                
            // Draw route line
            const routePath = L.polyline([startPoint, [station.lat, station.lng]], {
                color: '#28a745',
                weight: 4,
                opacity: 0.8,
                dashArray: '10, 5'
            }).addTo(this.map);
                
            this.searchMarkers.push(routePath);
                
            // Add route markers
            const startMarker = L.marker(startPoint, {
                icon: L.divIcon({
                    className: 'route-marker start-marker',
                    html: '<i class="fas fa-play"></i>',
                    iconSize: [30, 30],
                    iconAnchor: [15, 30]
                })
            }).addTo(this.map);
                
            const endMarker = L.marker([station.lat, station.lng], {
                icon: L.divIcon({
                    className: 'route-marker end-marker charging-station',
                    html: '<i class="fas fa-charging-station"></i>',
                    iconSize: [35, 35],
                    iconAnchor: [17, 35]
                })
            }).addTo(this.map);
                
            this.searchMarkers.push(startMarker, endMarker);
                
            // Fit map to show both points
            const group = new L.featureGroup([startMarker, endMarker]);
            this.map.fitBounds(group.getBounds().pad(0.1));
                
            // Show nearby stations in the info panel
            this.showNearbyStations(station);
                
            // Show navigation details
            this.displayNavigationDetails(station);
                
            // Update carbon savings with points
            this.addCarbonSavingsWithPoints(1.5); // Savings for choosing EV charging
                
            this.showNotification(`Navigation started to ${station.name}! 🔋`, 'success');
        }, 1500);
    }
        
    showNearbyStations(selectedStation) {
        // Filter nearby stations (within reasonable distance)
        const nearbyStations = this.sampleData.evStations
            .filter(s => s.id !== selectedStation.id)
            .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
            .slice(0, 3); // Show top 3 nearby stations
                
        if (nearbyStations.length === 0) {
            return;
        }
            
        const nearbyContent = `
            <div class="nearby-stations">
                <h4><i class="fas fa-map-marker-alt"></i> Nearby Charging Stations</h4>
                <div class="stations-list">
                    ${nearbyStations.map(station => {
                        const isAvailable = station.available > 0;
                        return `
                            <div class="nearby-station-item ${isAvailable ? 'available' : 'full'}">
                                <div class="station-header">
                                    <h5>${station.name}</h5>
                                    <span class="status-badge ${isAvailable ? 'available' : 'full'}">
                                        ${isAvailable ? 'Available' : 'Full'}
                                    </span>
                                </div>
                                <div class="station-details">
                                    <p><i class="fas fa-plug"></i> ${station.available}/${station.total} ports</p>
                                    <p><i class="fas fa-route"></i> ${station.distance} away</p>
                                    <p><i class="fas fa-bolt"></i> ${station.type} charging</p>
                                </div>
                                <button onclick="app.navigateToStation('${station.id}')" class="btn btn-eco-secondary btn-sm">
                                    <i class="fas fa-route"></i> Navigate Here
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
            
        // Show in info panel after a short delay
        setTimeout(() => {
            this.showInfoPanel({
                title: 'Charging Station Navigation',
                content: [{ label: '', value: nearbyContent }]
            });
        }, 500);
    }
        
    displayNavigationDetails(station) {
        const isAvailable = station.available > 0;
        const routeDetails = document.getElementById('routeDetails');
            
        if (routeDetails) {
            routeDetails.innerHTML = `
                <div class="navigation-details">
                    <div class="station-navigation-header">
                        <h4><i class="fas fa-charging-station"></i> ${station.name}</h4>
                        <span class="status-badge ${isAvailable ? 'available' : 'full'}">
                            ${isAvailable ? 'Available' : 'Full'}
                        </span>
                    </div>
                        
                    <div class="navigation-stats">
                        <div class="stat-item distance">
                            <div class="stat-icon"><i class="fas fa-route"></i></div>
                            <div class="stat-value">${station.distance}</div>
                            <div class="stat-label">Distance</div>
                        </div>
                        <div class="stat-item time">
                            <div class="stat-icon"><i class="fas fa-clock"></i></div>
                            <div class="stat-value">${station.estimatedTime}</div>
                            <div class="stat-label">ETA</div>
                        </div>
                        <div class="stat-item ports">
                            <div class="stat-icon"><i class="fas fa-plug"></i></div>
                            <div class="stat-value">${station.available}/${station.total}</div>
                            <div class="stat-label">Available</div>
                        </div>
                        <div class="stat-item type">
                            <div class="stat-icon"><i class="fas fa-bolt"></i></div>
                            <div class="stat-value">${station.type}</div>
                            <div class="stat-label">Charging</div>
                        </div>
                    </div>
                        
                    <div class="station-info-details">
                        <p><i class="fas fa-map-marker-alt"></i> <strong>Address:</strong> ${station.address}</p>
                        <p><i class="fas fa-clock"></i> <strong>Wait Time:</strong> ${isAvailable ? 'No wait expected' : '~15 min wait'}</p>
                        <p><i class="fas fa-leaf"></i> <strong>Carbon Impact:</strong> Zero emissions charging</p>
                    </div>
                        
                    <div class="navigation-actions">
                        <button onclick="app.startChargingNavigation()" class="btn btn-eco-primary start-navigation">
                            <i class="fas fa-play"></i> Start Live Navigation
                        </button>
                        <button onclick="app.callStation()" class="btn btn-secondary">
                            <i class="fas fa-phone"></i> Call Station
                        </button>
                    </div>
                </div>
            `;
                
            routeDetails.classList.add('show');
        }
    }
        
    startChargingNavigation() {
        this.showNotification('Live navigation to charging station started! 🧭⚡', 'success');
        // In a real app, this would start turn-by-turn navigation
    }
        
    callStation() {
        this.showNotification('Calling charging station... 📞', 'info');
        // In a real app, this would initiate a phone call
    }
    
    updateCarbonDisplay() {
        // Update welcome card carbon savings
        const carbonSavedElement = document.getElementById('carbonSaved');
        if (carbonSavedElement) {
            carbonSavedElement.textContent = `${this.carbonSavings.today.toFixed(1)} kg CO₂`;
        }
        
        // Update progress bar
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            const progressPercentage = (this.carbonSavings.today / this.carbonSavings.goal) * 100;
            progressFill.style.width = `${Math.min(progressPercentage, 100)}%`;
        }
    }
}

// Initialize the application when the page loads
let app;
document.addEventListener('DOMContentLoaded', () => {
    try {
        app = new SustainableTransportApp();
        
        // Add global error handler
        window.addEventListener('error', (e) => {
            console.error('Global error:', e.error);
            if (app && app.showNotification) {
                app.showNotification('An error occurred. Check console for details.', 'error');
            }
        });
        
        // Add global click debugging
        document.addEventListener('click', (e) => {
            if (e.target.closest('button') || e.target.closest('.btn') || e.target.closest('.fab') || e.target.closest('.nav-item')) {
                console.log('Button clicked:', e.target, 'Type:', e.target.tagName, 'Classes:', e.target.className);
            }
        });
        
        console.log('Application initialized successfully');
        
        // Add some sample POIs after a short delay
        setTimeout(() => {
            if (app.map) {
                // Add sample POIs around Hyderabad
                app.addPOI(17.4065, 78.4772, 'HITEC City', 'general');
                app.addPOI(17.4239, 78.4738, 'Gachibowli', 'general');
                app.addPOI(17.3850, 78.4867, 'Banjara Hills', 'general');
                app.addPOI(17.4126, 78.3984, 'Kukatpally', 'general');
            }
        }, 1000);
        
    } catch (error) {
        console.error('Failed to initialize application:', error);
    }
});