@echo off
echo.
echo ================================================================
echo          Sustainable Transport Application Launcher
echo ================================================================
echo.
echo Starting your eco-friendly maps application...
echo.
echo If the browser doesn't open automatically, manually open:
echo %~dp0index.html
echo.
echo 🌍 SUSTAINABLE TRANSPORT FEATURES:
echo  🚍 Public Transport - Live routes and schedules
echo  🚶 Walking/Cycling - Safe routes with eco-benefits
echo  🚗 Carpool - Connect with eco-conscious drivers
echo  ⚡ EV Charging - Find available charging stations
echo  🏆 Eco Rewards - Track carbon savings and earn points
echo  🌙 Dark/Light - Toggle between themes
echo.
echo 🌱 Your carbon footprint tracking starts now!
echo Press any key to open the application...
pause >nul

start "" "%~dp0index.html"

echo.
echo 🌍 Application launched! 
echo 📝 Tips for best experience:
echo  1. Allow location permissions for GPS features
echo  2. Try the different transport modes in bottom menu
echo  3. Check your carbon savings in the welcome card
echo  4. Explore EV stations and carpool options
echo  5. Toggle dark mode in settings
echo.
echo Press any key to exit...
pause >nul