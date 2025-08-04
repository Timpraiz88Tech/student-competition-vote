# FACE OF NEW LIFE STUDY CAMP 2025 - Online Voting Application

A beautiful and modern online voting application with MTN Mobile Money integration for the FACE OF NEW LIFE STUDY CAMP 2025 contest.

## 🌟 Features

- **Beautiful UI Design**: Pink and sky blue color scheme with bento floating cards
- **Real-time Voting**: Live updates using Socket.IO
- **MTN Mobile Money Integration**: Payment processing with account number 0555256730
- **Interactive Bar Graph**: Real-time chart showing vote counts in descending order
- **Mobile App Download**: Download button for mobile application
- **Responsive Design**: Works perfectly on all devices
- **Customizable Voting**: Users can choose vote count and payment amount
- **Payment Reference**: Uses contestant name as payment reference
- **Real-time Notifications**: Beautiful notification system
- **Auto-updating Chart**: Chart updates automatically when votes are cast

## 🚀 Quick Start

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Development Mode

For development with auto-restart:
```bash
npm run dev
```

## 📱 How to Use

### For Voters

1. **View Contestants**: Browse through the beautiful contestant cards
2. **Cast Vote**: Click "Vote Now" on your preferred contestant
3. **Fill Details**: Enter your name, phone number, vote count, and payment amount
4. **Payment**: Use MTN Mobile Money to pay to 0555256730
5. **Reference**: Use the contestant's name as payment reference
6. **Confirmation**: Your votes will be counted once payment is confirmed

### For Administrators

- **Real-time Monitoring**: Watch the live bar graph update as votes come in
- **Transaction History**: All voting transactions are stored and can be viewed
- **Mobile App**: Users can download the mobile application for better experience

## 🎨 Design Features

- **Color Scheme**: Pink (#FF69B4) and Sky Blue (#87CEEB) gradient background
- **Bento Cards**: Modern floating card design with glassmorphism effects
- **Animations**: Smooth fade-in and slide animations
- **Responsive**: Perfect on desktop, tablet, and mobile devices
- **Interactive Elements**: Hover effects and smooth transitions

## 📊 Chart Features

- **Real-time Updates**: Chart updates automatically when votes are cast
- **Color-coded Bars**: Each contestant has a unique color
- **Descending Order**: Shows highest to lowest vote counts
- **Smooth Animations**: Beautiful chart animations
- **Responsive**: Adapts to different screen sizes

## 💳 Payment Integration

- **MTN Mobile Money**: Account number 0555256730
- **Flexible Amounts**: Users can choose their payment amount
- **Reference System**: Contestant name used as payment reference
- **Payment Instructions**: Clear instructions displayed after vote submission

## 🔧 Technical Details

### Backend (Node.js + Express)
- **Server**: Express.js with Socket.IO for real-time updates
- **API Endpoints**: RESTful API for voting and data retrieval
- **Real-time**: Socket.IO for live vote updates
- **Data Storage**: In-memory storage (can be extended to database)

### Frontend (Vanilla JavaScript)
- **UI Framework**: Pure HTML, CSS, and JavaScript
- **Charts**: Chart.js for beautiful bar graphs
- **Real-time**: Socket.IO client for live updates
- **Responsive**: CSS Grid and Flexbox for layout

### Dependencies
- `express`: Web server framework
- `socket.io`: Real-time communication
- `cors`: Cross-origin resource sharing
- `body-parser`: Request body parsing
- `uuid`: Unique ID generation
- `chart.js`: Chart library for graphs

## 📁 Project Structure

```
vvt/
├── package.json          # Project dependencies and scripts
├── server.js            # Express server with Socket.IO
├── README.md            # This file
└── public/              # Frontend files
    ├── index.html       # Main HTML file
    ├── styles.css       # CSS styles
    └── script.js        # JavaScript functionality
```

## 🎯 API Endpoints

- `GET /` - Main application page
- `GET /api/contestants` - Get all contestants
- `POST /api/vote` - Submit a vote
- `GET /api/transactions` - Get voting transactions
- `GET /download` - Mobile app download link

## 🔒 Security Features

- Input validation for all forms
- XSS protection
- CORS configuration
- Request sanitization

## 📱 Mobile App Download

The application includes a download button for the mobile app. Users can:
- Download the APK file
- Install on Android devices
- Access the voting system on mobile

## 🎨 Customization

### Colors
The application uses a pink and sky blue color scheme. You can customize colors in `public/styles.css`:

```css
/* Main colors */
--primary-pink: #FF69B4;
--primary-blue: #87CEEB;
```

### Contestants
Add or modify contestants in `server.js`:

```javascript
let contestants = [
  {
    id: 1,
    name: "Contestant Name",
    image: "image-url",
    votes: 0,
    description: "Contestant description"
  }
];
```

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Environment Variables
- `PORT`: Server port (default: 3000)

## 📞 Support

For support or questions about the FACE OF NEW LIFE STUDY CAMP 2025 voting application, please contact the development team.

## 📄 License

This project is created for the FACE OF NEW LIFE STUDY CAMP 2025 contest.

---

**🎉 Happy Voting! 🎉**

*FACE OF NEW LIFE STUDY CAMP 2025 - Where Dreams Come True* 