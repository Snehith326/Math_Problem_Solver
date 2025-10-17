# 🚀 Math Problem Solver - Live Demo

Your frontend and backend are now running! Here's how to test the complete system:

## 🌐 Access the Application

**Frontend**: http://localhost:3000  
**Backend API**: http://localhost:5000

## 📋 Test Cases

### 1. Simple Interest
**Input:**
- Principal: 10000
- Rate: 5
- Time: 2
- Amount: (leave empty)

**Expected Output:**
- Simple Interest: ₹1000
- Amount: ₹11000
- 5 detailed steps showing the calculation

### 2. Compound Interest  
**Input:**
- Principal: 10000
- Rate: 10
- Time: 3
- Amount: (leave empty)

**Expected Output:**
- Amount: ₹13310
- 6 detailed steps with formula derivation

### 3. Pythagorean Triplet
**Input:**
- Given Number: 12

**Expected Output:**
- Triplet: (12, 35, 37)
- 4 steps showing formula application and verification

## 🔧 API Testing (Optional)

You can also test the API directly:

```bash
# Health check
curl http://localhost:5000/health

# Get problem types
curl http://localhost:5000/api/problems/types

# Solve simple interest
curl -X POST http://localhost:5000/api/problems/solve \
  -H "Content-Type: application/json" \
  -d '{"problemType":"simpleInterest","inputData":{"principal":10000,"rate":5,"time":2}}'
```

## 🎯 Features to Test

1. **Problem Type Switching**: Click between the three problem types
2. **Form Validation**: Try submitting with missing fields
3. **Step-by-step Solutions**: See detailed mathematical steps
4. **Responsive Design**: Resize your browser window
5. **Error Handling**: Try invalid inputs
6. **Clear Functionality**: Use the clear button to reset

## 🔄 Data Flow Example

When you submit a Simple Interest problem:

1. **Frontend** collects form data
2. **API Call** to `/api/problems/solve`
3. **Backend** processes with SimpleInterestSolver
4. **Response** with structured steps
5. **Frontend** renders beautiful step-by-step solution

## 🎨 UI Features

- **Modern Design**: Gradient backgrounds and smooth animations
- **Step Visualization**: Numbered steps with color-coded content
- **Formula Display**: Mathematical formulas in monospace font
- **Result Highlighting**: Final answers prominently displayed
- **Mobile Responsive**: Works on all screen sizes

## 🚀 Ready to Use!

Open http://localhost:3000 in your browser and start solving math problems!

Both servers are running and ready to handle requests.