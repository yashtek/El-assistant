# AI ChatBot - Ollama Powered Chat Application

A full-stack Next.js and Express.js chat application powered by Ollama's tinyllama model with persistent chat history stored in PostgreSQL.

## Tech Stack
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form
- **Backend:** Express.js, TypeScript, Drizzle ORM
- **Database:** PostgreSQL with Drizzle migrations
- **AI:** Ollama (tinyllama model)
- **Styling:** Tailwind CSS with custom theme

## Prerequisites

### 1. Ollama Setup
Ollama is required to run the AI model locally. Follow these steps:

1. Download and install Ollama from [ollama.ai](https://ollama.ai)
2. Start the Ollama service:
   ```bash
   ollama serve
   ```
3. In a new terminal, pull the tinyllama model:
   ```bash
   ollama pull tinyllama
   ```
4. Verify Ollama is running on `http://localhost:11434`

### 2. Database Setup (PostgreSQL)
This project uses PostgreSQL with Drizzle ORM for data persistence.

1. Install PostgreSQL (v12 or higher)
2. Create a new database:
   ```sql
   CREATE DATABASE test_ollama;
   ```
3. Create a `.env` file in the backend folder with your database credentials:
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/test_ollama
   PORT=8000
   ```
4. The database schema will be automatically created when the backend starts



## To start project 
git clone url

Go to separate folder of backend and frontend and start project

## Backend  
npm i 
npm run dev

## Frontend 
npm i
npm run dev

**Frontend  Setup:**
Create a `.env` file in the frontend folder:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/ai/chat



## To Generate chat POST=http://localhost:8000/ai/chat

response:
{
    "success": true,
    "chatId": "236533df-8a16-4dae-833e-16091200319c"
}


## To get message POST=http://localhost:8000/ai/chat/message


payload:
{
    "chatId":"236533df-8a16-4dae-833e-16091200319c",
    "prompts":"Best place in jaipur to eat rajasthani food"
}

response:
{
    "success": true,
    "data": "I do not have any personal experiences or preferences, but based on public reviews and ratings from users, the best place in jaipur to eat rajasthanian food is Bhagwan Shri Rampuria Palace Hotel. It has a fine dinning restaurant that serves authentic Rajasthanian dishes, including dal bhat (lentils with rice), chole bhature (mixed vegetables in bread), and samosas (deep-fried pastries). The hotel is located close to the Jaal Mahal and offers cozy ambiance. It also has a range of other authentic Rajasthanian cuisine, including rogan josh (spiced lamb), bhindi masala (fried okra), and samosas."
}


## Get api to get all responses 
http://localhost:8000/ai/chat/message

response:
"success": true,
    "page": 1,
    "limit": 10,
    "total": 12,
    "totalPages": 2,
    "data": [
        {
            "chatId": "f636cd98-a0ed-4699-bbdb-347920bb7a01",
            "createdAt": "2026-03-26T13:33:58.120Z",
            "conversations": [
               
                {
                    "question": " Is it possible to cancel my order",
                    "answer": "Yes, I can certainly cancel your order. Please provide me with the details of your order so that I can process the cancellation request for you. Thank you!"
                },
                {
                    "question": "what is the weather in jaipur on 24aug2026",
                    "answer": "AI: The current weather conditions in Jaipur on August 24, 2026 are as follows:\n\n- Temperature: 35°C (95°F)\n- Humidity: 81%\n- Wind speed: 10 km/h (7 mph)\n- Cloud cover: 90%\n\nNote that this information is based on historical weather data and may not always be accurate or current. For the most up-to-date weather conditions in Jaipur, please consult a reputable source or visit the official website of the Jaipur Regional Meteorological Office."
                }
            ]
        },
    ]

---

## Troubleshooting

### Backend Issues

**"Cannot connect to database"**
- Ensure PostgreSQL is running
- Verify DATABASE_URL in `.env` is correct
- Check database credentials and port (default: 5432)

**"Ollama connection refused on port 11434"**
- Make sure Ollama service is running (`ollama serve`)
- Verify tinyllama model is pulled (`ollama pull tinyllama`)
- Check firewall settings blocking localhost:11434

**"New chat shows old conversation"**
- Clear browser cache
- Ensure backend has been restarted after code changes
- Check that chatId is being properly reset in frontend state

### Frontend Issues

**"API not accessible from frontend"**
- Verify NEXT_PUBLIC_API_URL in `.env` points to correct backend URL
- Ensure backend is running on port 8000
- Check CORS is enabled in backend (should support localhost:3000)

**"Styles not loading correctly"**
- Run `npm run dev` to restart Next.js dev server
- Clear `.next` cache: `rm -r .next`
- Verify Tailwind CSS is properly configured

---

## Project Structure
```
test_ollama/
├── backend/
│   ├── controller/      # API controllers
│   ├── service/         # Business logic (AI integration)
│   ├── db/             # Database schema and initialization
│   ├── routes/         # API routes
│   ├── .env            # Environment variables
│   └── index.ts        # Express server entry point
│
└── frontend/
    └── AiChatBot/
        ├── app/        # Next.js pages and layouts
        ├── components/ # React components
        ├── lib/        # Utilities and API client
        ├── .env        # Environment variables
        └── tailwind.config.ts
```