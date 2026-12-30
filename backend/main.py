from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import time
import random
import numpy as np

app = FastAPI(title="OceanGuard API", version="1.0.0")

@app.middleware("http")
async def mark_demo(request, call_next):
    response = await call_next(request)
    response.headers["X-Vitharn-Demo"] = "synthetic"
    return response


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173", "http://127.0.0.1:4173", "http://localhost:4173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simulated marine monitoring system
class MarineMonitoring:
    def __init__(self):
        self.sensors = {}
        self.alerts = []
        self.marine_life = []
        self.initialize_system()
    
    def initialize_system(self):
        """Initialize marine monitoring system"""
        self.sensors = {
            "temperature": 18.5,
            "ph": 8.1,
            "oxygen": 7.2,
            "pollution": 45,
            "salinity": 35,
            "turbidity": 2.3
        }
        
        self.alerts = [
            {
                "id": 1,
                "title": "Oil Spill Detected",
                "description": "Oil slick detected near Sector 7",
                "severity": "high",
                "location": "Sector 7"
            },
            {
                "id": 2,
                "title": "Low Oxygen Levels",
                "description": "Dissolved oxygen below safe threshold",
                "severity": "medium",
                "location": "Zone B"
            },
            {
                "id": 3,
                "title": "Plastic Debris",
                "description": "High concentration of microplastics",
                "severity": "medium",
                "location": "Coastal Area"
            }
        ]
        
        self.marine_life = [
            {
                "id": 1,
                "name": "Coral Reefs",
                "population": 45000,
                "health": 78,
                "status": "stable"
            },
            {
                "id": 2,
                "name": "Fish Population",
                "population": 125000,
                "health": 85,
                "status": "healthy"
            },
            {
                "id": 3,
                "name": "Marine Mammals",
                "population": 3200,
                "health": 62,
                "status": "concern"
            }
        ]
    
    def detect_pollution(self, sensor_data):
        """
        Detect pollution levels from sensor data.
        In production, this would:
        - Analyze chemical composition
        - Detect oil spills
        - Measure plastic concentration
        - Identify heavy metals
        - Generate pollution index
        """
        pollution_index = (
            sensor_data.get('turbidity', 0) * 10 +
            sensor_data.get('chemical', 0) * 5 +
            sensor_data.get('plastic', 0) * 15
        )
        return min(100, pollution_index)
    
    def track_marine_health(self, species_id):
        """
        Track health of marine species.
        In production, this would:
        - Monitor population trends
        - Assess habitat quality
        - Track migration patterns
        - Predict population changes
        """
        species = next((s for s in self.marine_life if s["id"] == species_id), None)
        if not species:
            return None
        
        health_factors = {
            'water_quality': random.uniform(0.7, 1.0),
            'food_availability': random.uniform(0.6, 1.0),
            'predation_pressure': random.uniform(0.8, 1.0),
            'climate_impact': random.uniform(0.5, 1.0)
        }
        
        overall_health = (
            species['health'] * 
            sum(health_factors.values()) / len(health_factors)
        )
        
        return {
            'species': species['name'],
            'health_score': round(overall_health, 1),
            'trend': random.choice(['increasing', 'stable', 'decreasing']),
            'factors': health_factors
        }

monitor = MarineMonitoring()

@app.get("/")
async def root():
    return {"message": "OceanGuard API - Marine Ecosystem Monitoring (synthetic demo)"}

@app.get("/sensors")
async def get_sensors():
    """
    Get current sensor readings.
    In production, this would:
    - Query IoT sensor network
    - Include GPS coordinates
    - Show calibration status
    - Provide historical data
    """
    return monitor.sensors

@app.get("/alerts")
async def get_alerts():
    """
    Get environmental alerts.
    In production, this would:
    - Query alert database
    - Include severity levels
    - Show resolution status
    - Provide automated responses
    """
    return monitor.alerts

@app.get("/marine-life")
async def get_marine_life():
    """
    Get marine life tracking data.
    In production, this would:
    - Query species database
    - Include population trends
    - Show migration patterns
    - Provide health assessments
    """
    return monitor.marine_life

@app.get("/health/{species_id}")
async def get_species_health(species_id: int):
    """
    Get health data for specific species.
    In production, this would:
    - Calculate health metrics
    - Provide trend analysis
    - Suggest interventions
    - Show habitat quality
    """
    health = monitor.track_marine_health(species_id)
    
    if not health:
        raise HTTPException(status_code=404, detail="Species not found")
    
    return health

@app.get("/pollution")
async def get_pollution_data():
    """
    Get pollution monitoring data.
    In production, this would:
    - Aggregate pollution sensors
    - Show pollution sources
    - Provide trend analysis
    - Include regulatory compliance
    """
    return {
        "overall_index": monitor.sensors['pollution'],
        "sources": {
            "industrial": 35,
            "agricultural": 25,
            "urban": 20,
            "shipping": 15,
            "natural": 5
        },
        "trend": "decreasing",
        "compliance": "partial"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8017)
