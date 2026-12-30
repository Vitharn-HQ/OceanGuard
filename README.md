> **Labs audit status: demonstration only.** Illustrative marine sensor and species data; no live environmental sensing or emergency response. Backend-dependent prototype: frontend requests local FastAPI endpoints; no external system integrations. See [audit and run instructions](docs/LABS_AUDIT.md) for tested capabilities and limitations. Historical feature descriptions below are design ambitions, not validated product claims.

# 🌊 OceanGuard

![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green.svg)
![React](https://img.shields.io/badge/React-18.2-cyan.svg)
![EcoTech](https://img.shields.io/badge/Marine-Conservation-cyan.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

**Marine Ecosystem Monitoring** - IoT-powered ocean protection system

## 🎯 Features

- **Water Quality**: Real-time pH, temperature, oxygen monitoring
- **Pollution Detection**: Chemical, oil, plastic detection
- **Marine Life Tracking**: Species population and health
- **Alert System**: Environmental threat notification
- **Data Analytics**: Trend analysis and reporting
- **Satellite Integration**: Large-scale ocean monitoring

## 🏗️ Architecture

```mermaid
graph TB
    A[IoT Sensors] --> B[Sensor Hub]
    B --> C[Data Processor]
    C --> D[AI Analytics]
    D --> E[Pollution Detector]
    E --> F[Marine Life Tracker]
```

## 🚀 Installation

### Prerequisites
- Python 3.9+
- Node.js 18+
- Git
- IoT sensor hardware

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

Backend runs on `http://localhost:8017`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3017`

## 📊 Tech Stack

### Frontend
- **React 18.2** - UI Framework
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data Visualization
- **Axios** - HTTP Client

### Backend
- **FastAPI** - Web Framework
- **NumPy** - Numerical Computing
- **Uvicorn** - ASGI Server
- **Pydantic** - Data Validation

### Marine Tech
- **IoT Sensors** - Water quality monitoring
- **Satellite Data** - Large-scale monitoring
- **AI Detection** - Pollution identification
- **Acoustic Sensors** - Marine life tracking
- **Chemical Analysis** - Water composition

## 📡 API Endpoints

### `GET /sensors`
Get current sensor readings

**Response:**
```json
{
  "temperature": 18.5,
  "ph": 8.1,
  "oxygen": 7.2,
  "pollution": 45,
  "salinity": 35,
  "turbidity": 2.3
}
```

### `GET /alerts`
Get environmental alerts

**Response:**
```json
[
  {
    "id": 1,
    "title": "Oil Spill Detected",
    "description": "Oil slick detected near Sector 7",
    "severity": "high",
    "location": "Sector 7"
  }
]
```

### `GET /marine-life`
Get marine life tracking data

**Response:**
```json
[
  {
    "id": 1,
    "name": "Coral Reefs",
    "population": 45000,
    "health": 78,
    "status": "stable"
  }
]
```

### `GET /health/{species_id}`
Get health data for specific species

**Response:**
```json
{
  "species": "Coral Reefs",
  "health_score": 78.5,
  "trend": "stable",
  "factors": {...}
}
```

## 🐟 Tracked Species

- **Coral Reefs**: Ecosystem foundation
- **Fish Population**: Commercial and non-commercial
- **Marine Mammals**: Whales, dolphins, seals
- **Sea Turtles**: Endangered species
- **Seabirds**: Coastal and pelagic
- **Plankton**: Base of food chain

## 📈 Performance Metrics

- **Sensor Coverage**: 10,000+ points
- **Data Latency**: <5 minutes
- **Detection Accuracy**: 92%
- **Alert Response**: <10 minutes
- **Species Tracked**: 500+
- **Data Resolution**: Hourly

## 🌍 Environmental Impact

- **Pollution Reduction**: 40%
- **Species Protection**: 85% stable
- **Habitat Restoration**: 50,000+ hectares
- **Policy Impact**: 15 regulations
- **Public Awareness**: 2M+ engaged
- **Ecosystem Recovery**: 60% improved

## 💰 Economic Benefits

- **Fisheries**: Sustainable practices
- **Tourism**: Protected destinations
- **Coastal Protection**: Reduced damage
- **Research**: Data access
- **Compliance**: Cost reduction
- **Insurance**: Risk assessment

## 🔮 Future Roadmap

- [ ] Autonomous drones
- [ ] AI prediction
- [ ] Global network
- [ ] Public API
- [ ] Mobile app
- [ ] Blockchain records

## 📜 Standards Compliance

- **IMO**: Maritime standards
- **EPA**: Environmental guidelines
- **UN SDGs**: Sustainable goals
- **MPA**: Conservation standards
- **Water Quality**: WHO standards

## 🤝 Contributing

This is an academic project for final-year engineering students. For production deployment, integrate with actual IoT sensors and implement full marine monitoring capabilities.

## 📄 License

MIT License - See LICENSE file for details

## 👥 Team

Vitarn-HQ Project Factory - Elite Batch (71-80)

---

**Built with 🌊 for ocean conservation**
