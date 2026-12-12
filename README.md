

\# AuctionPulse 🚀\
\
\### Smart Multi-Category Online Auction Platform\
\
🌐 \*\*Live Website:\*\* [https\://actionpulse-frontend.onrender.com]\(https\://actionpulse-frontend.onrender.com)\
\
💻 \*\*GitHub Repository:\*\* [AuctionPulse]\(https\://github.com/cse23r01a05cq/AuctionPulse)\
\
AuctionPulse is a full-stack online auction platform that enables users to securely create auctions, discover products, place bids, and manage their auction activities through a centralized web application.\
\
The project is built using the \*\*MERN stack\*\* with \*\*JWT-based authentication\*\*, \*\*RESTful APIs\*\*, and \*\*MongoDB\*\* for persistent data management.\
\
\---\
\
\## 📌 Project Overview\
\
Traditional online auction platforms can be complex to manage when users need to create listings, monitor bids, and participate in multiple auctions.\
\
\*\*AuctionPulse\*\* provides a simple and secure platform where users can:\
\
\* Create and manage auctions\
\* Browse available auction items\
\* Participate in bidding\
\* Track the highest bid\
\* View bidding activity\
\* Secure their accounts using authentication\
\
The system follows a \*\*client-server architecture\*\*, with a React frontend communicating with a Node.js/Express backend through REST APIs.\
\
\---\
\
\## ✨ Key Features\
\
\### 👤 User Authentication\
\
\* User registration and login\
\* JWT-based authentication\
\* Protected API routes\
\* Secure access to user-specific operations\
\
\### 🏷️ Auction Management\
\
\* Create new auctions\
\* View available auctions\
\* View individual auction details\
\* Update auction information\
\* Delete auctions\
\* Manage auction lifecycle\
\
\### 💰 Bidding System\
\
\* Place bids on auctions\
\* Validate bids against the current highest bid\
\* Automatically update the highest bid\
\* Retrieve bidding history\
\* Manage individual bids\
\
\### 🗄️ Database Management\
\
\* MongoDB for persistent storage\
\* Mongoose for schema modeling\
\* Structured User, Auction, and Bid collections\
\
\### 🔐 Security\
\
\* JWT authentication\
\* Protected routes\
\* Environment variables for sensitive configuration\
\* Server-side validation\
\* Authentication middleware\
\
\---\
\
\## 🛠️ Tech Stack\
\
\| Layer | Technologies |\
\|---|---|\
\| Frontend | React.js, JavaScript, HTML5, CSS3 |\
\| Build Tool | Vite |\
\| Backend | Node.js, Express.js |\
\| Database | MongoDB, Mongoose |\
\| Authentication | JSON Web Token (JWT) |\
\| API Testing | Postman |\
\| Development | VS Code, Nodemon |\
\| Version Control | Git, GitHub |\
\
\---\
\
\## 🏗️ System Architecture\
\
\`\`\`text\
&#x20;                   ┌─────────────────────┐\
&#x20;                   │       User          │\
&#x20;                   └──────────┬──────────┘\
&#x20;                              │\
&#x20;                              ▼\
&#x20;                   ┌─────────────────────┐\
&#x20;                   │   React Frontend    │\
&#x20;                   │       + Vite        │\
&#x20;                   └──────────┬──────────┘\
&#x20;                              │\
&#x20;                        REST API Requests\
&#x20;                              │\
&#x20;                              ▼\
&#x20;                   ┌─────────────────────┐\
&#x20;                   │   Express.js API    │\
&#x20;                   │      Server         │\
&#x20;                   └──────────┬──────────┘\
&#x20;                              │\
&#x20;                 ┌────────────┼────────────┐\
&#x20;                 │            │            │\
&#x20;                 ▼            ▼            ▼\
&#x20;            Auth/JWT      Controllers    Routes\
&#x20;                 │            │            │\
&#x20;                 └────────────┼────────────┘\
&#x20;                              │\
&#x20;                              ▼\
&#x20;                   ┌─────────────────────┐\
&#x20;                   │      Mongoose       │\
&#x20;                   └──────────┬──────────┘\
&#x20;                              │\
&#x20;                              ▼\
&#x20;                   ┌─────────────────────┐\
&#x20;                   │      MongoDB        │\
&#x20;                   └─────────────────────┘\
\`\`\`\
\
\---\
\
\## 🔄 Application Workflow\
\
\`\`\`text\
User\
&#x20; │\
&#x20; ▼\
Register / Login\
&#x20; │\
&#x20; ▼\
JWT Token Generated\
&#x20; │\
&#x20; ▼\
Authenticated User\
&#x20; │\
&#x20; ├──────────────► Browse Auctions\
&#x20; │\
&#x20; ├──────────────► Create Auction\
&#x20; │\
&#x20; ├──────────────► Place Bid\
&#x20; │\
&#x20; └──────────────► Manage Activity\
&#x20;                        │\
&#x20;                        ▼\
&#x20;                 Backend Validation\
&#x20;                        │\
&#x20;                        ▼\
&#x20;                    MongoDB\
&#x20;                        │\
&#x20;                        ▼\
&#x20;                 Updated Response\
&#x20;                        │\
&#x20;                        ▼\
&#x20;                 React Interface\
\`\`\`\
\
\---\
\
\## 📂 Project Structure\
\
\`\`\`text\
AuctionPulse/\
│\
├── client/\
│   ├── src/\
│   │   ├── components/\
│   │   ├── pages/\
│   │   ├── services/\
│   │   ├── App.jsx\
│   │   └── main.jsx\
│   ├── public/\
│   ├── package.json\
│   └── vite.config.js\
│\
├── server/\
│   ├── controllers/\
│   ├── middleware/\
│   ├── models/\
│   ├── routes/\
│   ├── config/\
│   ├── server.js\
│   └── package.json\
│\
├── .gitignore\
└── README.md\
\`\`\`\
\
\---\
\
\## 🔌 REST API\
\
\### Authentication\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/api/auth/register\` | Register a new user |\
\| POST | \`/api/auth/login\` | Authenticate user |\
\
\### Auctions\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| GET | \`/api/auctions\` | Get all auctions |\
\| GET | \`/api/auctions/:id\` | Get auction by ID |\
\| POST | \`/api/auctions\` | Create auction |\
\| PUT | \`/api/auctions/:id\` | Update auction |\
\| DELETE | \`/api/auctions/:id\` | Delete auction |\
\
\### Bids\
\
\| Method | Endpoint | Description |\
\|---|---|---|\
\| POST | \`/api/bids\` | Place a bid |\
\| GET | \`/api/bids\` | Get all bids |\
\| GET | \`/api/bids/:id\` | Get bid by ID |\
\| DELETE | \`/api/bids/:id\` | Delete bid |\
\
\---\
\
\## 🧩 Core Backend Modules\
\
\### Authentication Middleware\
\
The authentication middleware verifies the JWT token attached to protected requests before allowing access to restricted resources.\
\
\`\`\`text\
Client Request\
&#x20;     ↓\
Authorization Header\
&#x20;     ↓\
JWT Verification\
&#x20;     ↓\
Valid Token?\
&#x20;  ↙       ↘\
&#x20;Yes        No\
&#x20; ↓          ↓\
Access     401 Error\
Route\
\`\`\`\
\
\### Bidding Logic\
\
When a user places a bid:\
\
\`\`\`text\
Receive Bid\
&#x20;    ↓\
Authenticate User\
&#x20;    ↓\
Find Auction\
&#x20;    ↓\
Check Current Highest Bid\
&#x20;    ↓\
Validate New Bid\
&#x20;    ↓\
Save Bid\
&#x20;    ↓\
Update Highest Bid\
&#x20;    ↓\
Return Response\
\`\`\`\
\
This ensures that a bid does not incorrectly overwrite a higher existing bid.\
\
\---\
\
\## 🗃️ Database Design\
\
\### User\
\
\`\`\`text\
User\
├── name\
├── email\
└── password\
\`\`\`\
\
\### Auction\
\
\`\`\`text\
Auction\
├── title\
├── description\
├── category\
├── startingPrice\
├── currentHighestBid\
├── seller\
└── auction timing/status\
\`\`\`\
\
\### Bid\
\
\`\`\`text\
Bid\
├── auction\
├── bidder\
├── amount\
└── timestamp\
\`\`\`\
\
\---\
\
\## ⚙️ Installation & Setup\
\
\### 1. Clone the Repository\
\
\`\`\`bash\
git clone https\://github.com/cse23r01a05cq/AuctionPulse.git\
\
cd AuctionPulse\
\`\`\`\
\
\### 2. Install Backend Dependencies\
\
\`\`\`bash\
cd server\
npm install\
\`\`\`\
\
\### 3. Install Frontend Dependencies\
\
\`\`\`bash\
cd ../client\
npm install\
\`\`\`\
\
\### 4. Configure Environment Variables\
\
Create a \`.env\` file inside the \`server\` directory:\
\
\`\`\`env\
PORT=5000\
MONGO_URI=your_mongodb_connection_string\
JWT_SECRET=your_jwt_secret\
\`\`\`\
\
\*\*Important:\*\* Never upload the \`.env\` file or database credentials to GitHub.\
\
\### 5. Start Backend\
\
\`\`\`bash\
cd server\
npm run dev\
\`\`\`\
\
Backend:\
\
\`\`\`text\
http\://localhost:5000\
\`\`\`\
\
\### 6. Start Frontend\
\
Open another terminal:\
\
\`\`\`bash\
cd client\
npm run dev\
\`\`\`\
\
Frontend:\
\
\`\`\`text\
http\://localhost:5173\
\`\`\`\
\
\---\
\
\## 🧪 API Testing\
\
The backend APIs were tested using \*\*Postman\*\*.\
\
Testing covers:\
\
\* User registration\
\* User login\
\* JWT authentication\
\* Protected routes\
\* Auction CRUD operations\
\* Bid creation\
\* Highest-bid updates\
\* Bid retrieval\
\* Bid deletion\
\* Invalid request handling\
\* Authentication failures\
\
\---\
\
\## 🔐 Security Practices\
\
AuctionPulse follows several basic application security practices:\
\
\* JWT-based authentication\
\* Protected backend routes\
\* Password protection\
\* Environment-based configuration\
\* Server-side request validation\
\* MongoDB connection through environment variables\
\* Sensitive credentials excluded using \`.gitignore\`\
\
\---\
\
\## 📊 Future Enhancements\
\
The platform can be extended with:\
\
\* ⚡ Real-time bidding using Socket.IO\
\* 💳 Online payment integration\
\* 📧 Email notifications\
\* 🔔 Outbid and auction-ending notifications\
\* 🖼️ Product image uploads\
\* 👨‍💼 Admin dashboard\
\* 🔎 Advanced search and filtering\
\* 📈 Auction analytics\
\* 🤖 AI-based auction/product recommendations\
\* ☁️ Cloud deployment\
\
\---\
\
\## 🎯 Learning Outcomes\
\
Through this project, I gained practical experience in:\
\
\* Full-stack web application development\
\* REST API design\
\* React component development\
\* Node.js and Express.js backend development\
\* MongoDB database integration\
\* JWT authentication\
\* Middleware implementation\
\* CRUD operations\
\* API testing using Postman\
\* Git and GitHub version control\
\* Client-server communication\
\* Environment variable management\
\
\---\
\
\## 👩‍💻 Author\
\
\*\*Sathwika Anumula\*\*\
\
B.Tech — Computer Science Engineering  \
CMR Institute of Technology, Hyderabad\
\
\---\
\
\## 📄 License\
\
This project is developed for educational and portfolio purposes.\
\
