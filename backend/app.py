from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
import os

# Import blueprints
from routes.generate import generate_bp
from routes.upload import upload_bp
from routes.analytics import analytics_bp

load_dotenv()

app = Flask(__name__)
# Explicitly allow all origins for the new modular structure
CORS(app, resources={r"/*": {"origins": "*"}})

# Register blueprints
app.register_blueprint(generate_bp)
app.register_blueprint(upload_bp, url_prefix='/api') # /api/upload
app.register_blueprint(analytics_bp, url_prefix='/api') # /api/stats

if __name__ == "__main__":
    # Ensure it listens on the port we decided (5001)
    app.run(debug=True, port=5001, host='0.0.0.0')
