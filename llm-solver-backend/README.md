# Math Problem Solver

A full-stack application that solves mathematical problems with step-by-step solutions.

## Features

- **Simple Interest Calculator**: Calculate SI, principal, rate, or time
- **Compound Interest Calculator**: Calculate CI, principal, rate, or time  
- **Pythagorean Triplet Generator**: Generate triplets from a given number
- **Step-by-step solutions**: Detailed breakdown of each calculation
- **Modern UI**: Responsive design with smooth animations

## Project Structure

```
├── backend/
│   ├── controllers/     # Request handlers
│   ├── models/         # Data models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── utils/          # Helper functions
│   └── server.js       # Main server file
├── frontend/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # Styling
│   ├── script.js       # Frontend logic
│   └── package.json    # Frontend dependencies
└── README.md
```

## Quick Start

### 1. Start the Backend Server

```bash
# Install dependencies
npm install

# Start the server
npm start
```

The backend will run on `http://localhost:5000`

### 2. Start the Frontend

```bash
# Navigate to frontend directory
cd frontend

# Start a simple HTTP server
npm start
# OR use Python directly:
python -m http.server 3000
```

The frontend will be available at `http://localhost:3000`

### 3. Open in Browser

Visit `http://localhost:3000` and start solving math problems!

## API Endpoints

### POST `/api/problems/solve`
Solve a mathematical problem

**Request Body:**
```json
{
  "problemType": "simpleInterest|compoundInterest|pythagorean",
  "inputData": {
    // Problem-specific data
  }
}
```

**Simple Interest Example:**
```json
{
  "problemType": "simpleInterest",
  "inputData": {
    "principal": 10000,
    "rate": 5,
    "time": 2
  }
}
```

**Compound Interest Example:**
```json
{
  "problemType": "compoundInterest", 
  "inputData": {
    "principal": 10000,
    "rate": 10,
    "time": 3
  }
}
```

**Pythagorean Example:**
```json
{
  "problemType": "pythagorean",
  "inputData": {
    "givenNumber": 12
  }
}
```

### GET `/api/problems/types`
Get available problem types

### GET `/health`
Health check endpoint

## Response Format

```json
{
  "success": true,
  "data": {
    "steps": [
      {
        "stepNumber": 1,
        "title": "Step Title",
        "content": {
          "formula": "Mathematical formula",
          "calculation": "Calculation details",
          "result": "Step result"
        }
      }
    ],
    "finalAnswer": {
      "value": "Final answer",
      "unit": "Unit (optional)"
    }
  }
}
```

## Usage Examples

### Simple Interest
- Enter any 3 values: Principal, Rate, Time, or Amount
- The system will calculate the missing value
- Shows step-by-step calculation process

### Compound Interest  
- Enter any 3 values: Principal, Rate, Time, or Amount
- Supports complex calculations with detailed steps
- Shows formula derivation and substitution

### Pythagorean Triplet
- Enter any number from a potential triplet
- Generates the complete triplet (a, b, c)
- Verifies using Pythagorean theorem

## Technologies Used

### Backend
- Node.js + Express
- Custom mathematical solvers
- Modular architecture

### Frontend
- Vanilla JavaScript
- Modern CSS with Grid/Flexbox
- Responsive design
- Fetch API for backend communication

## Development

### Backend Development
```bash
# Install nodemon for auto-restart
npm install -g nodemon

# Start in development mode
npm start
```

### Frontend Development
The frontend uses vanilla HTML/CSS/JS, so any changes are immediately visible after refreshing the browser.

## Troubleshooting

### Backend not starting
- Check if port 5000 is available
- Ensure all dependencies are installed: `npm install`

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Ensure both servers are running

### CORS Issues
The backend includes CORS middleware, but if you encounter issues:
- Make sure both frontend and backend are running
- Check the API_BASE_URL in `frontend/script.js`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC License