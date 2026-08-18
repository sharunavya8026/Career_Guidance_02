# One-Stop Personalized Career & Education Advisor

A full-stack AI-powered platform for career guidance, college discovery, scholarships, and learning resources.

## Project Structure

- client/: React frontend
- server/: Express backend with MongoDB
- ai/: Flask recommendation service

## Setup

1. Install frontend dependencies:
   - cd client && npm install
2. Install backend dependencies:
   - cd server && npm install
3. Install AI dependencies:
   - cd ai && pip install -r requirements.txt
4. Configure environment variables in server/.env
5. Start the services:
   - cd server && npm run dev
   - cd client && npm start
   - cd ai && python app.py
