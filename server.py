#!/usr/bin/env python3
"""
Simple HTTP Server for Transportation Maps Application
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

PORT = 8080
HOST = 'localhost'

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).parent), **kwargs)
    
    def end_headers(self):
        # Add CORS headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def main():
    """Start the development server"""
    
    # Change to the script directory
    os.chdir(Path(__file__).parent)
    
    try:
        with socketserver.TCPServer((HOST, PORT), CustomHandler) as httpd:
            print("=" * 60)
            print("🗺️  Transportation Maps Application Server")
            print("=" * 60)
            print(f"📍 Server running at: http://{HOST}:{PORT}")
            print(f"📁 Serving files from: {os.getcwd()}")
            print("\n🚀 Features available:")
            print("   • Interactive map with search functionality")
            print("   • Real-time location tracking")
            print("   • Route planning and directions")
            print("   • Points of interest markers")
            print("   • Responsive mobile design")
            print("\n💡 Usage:")
            print("   • Click anywhere on the map to add markers")
            print("   • Use the search bar to find locations")
            print("   • Enable location services for best experience")
            print("   • Toggle routing mode to calculate directions")
            print("\n🛑 Press Ctrl+C to stop the server")
            print("=" * 60)
            
            # Try to open browser automatically
            try:
                webbrowser.open(f'http://{HOST}:{PORT}')
                print(f"\n🌐 Opening browser at http://{HOST}:{PORT}")
            except:
                print(f"\n🌐 Manually open your browser and go to: http://{HOST}:{PORT}")
            
            print("\n⏳ Starting server...")
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n\n🛑 Server stopped by user")
        sys.exit(0)
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"\n❌ Port {PORT} is already in use.")
            print(f"💡 Try using a different port or kill the process using port {PORT}")
            print(f"   You can also manually open index.html in your browser")
        else:
            print(f"\n❌ Error starting server: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()