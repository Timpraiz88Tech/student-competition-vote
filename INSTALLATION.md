# Installation Guide for FACE OF NEW LIFE STUDY CAMP 2025 Voting Application

## 🚀 Quick Setup

### Step 1: Install Node.js

1. **Download Node.js** from the official website: https://nodejs.org/
2. **Choose the LTS version** (recommended for most users)
3. **Run the installer** and follow the installation wizard
4. **Verify installation** by opening a new terminal/command prompt and running:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install Project Dependencies

1. **Open terminal/command prompt** in the project directory
2. **Run the installation command**:
   ```bash
   npm install
   ```

### Step 3: Start the Application

1. **Start the server**:
   ```bash
   npm start
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 📱 Demo Version (No Installation Required)

If you want to see the application immediately without installing Node.js:

1. **Open the `demo.html` file** in your web browser
2. **This is a standalone version** that works without any server
3. **All features are functional** except real-time updates

## 🔧 Alternative Installation Methods

### Using Chocolatey (Windows)
```bash
choco install nodejs
```

### Using Homebrew (macOS)
```bash
brew install node
```

### Using Snap (Linux)
```bash
sudo snap install node --classic
```

## 🎯 Features Available

### Full Version (with Node.js)
- ✅ Real-time voting updates
- ✅ Socket.IO live communication
- ✅ Server-side vote processing
- ✅ Transaction history
- ✅ Complete MTN Mobile Money integration
- ✅ Live bar graph updates
- ✅ Mobile app download functionality

### Demo Version (HTML only)
- ✅ Beautiful UI with pink and sky blue design
- ✅ Bento floating cards
- ✅ Interactive voting modal
- ✅ MTN Mobile Money payment instructions
- ✅ Bar graph with sample data
- ✅ Responsive design
- ✅ Download button (demo)

## 🎨 Design Features

- **Color Scheme**: Pink (#FF69B4) and Sky Blue (#87CEEB)
- **Bento Cards**: Modern floating card design
- **Glassmorphism**: Beautiful blur effects
- **Responsive**: Works on all devices
- **Animations**: Smooth transitions and hover effects

## 📊 Chart Features

- **Real-time Updates**: Live vote count updates
- **Color-coded Bars**: Each contestant has unique colors
- **Descending Order**: Highest to lowest vote counts
- **Smooth Animations**: Beautiful chart transitions

## 💳 Payment Integration

- **MTN Mobile Money**: Account number 0555256730
- **Flexible Amounts**: Users choose payment amount
- **Reference System**: Contestant name as payment reference
- **Payment Instructions**: Clear guidance after vote submission

## 🚨 Troubleshooting

### Node.js not found
- Make sure Node.js is installed correctly
- Restart your terminal/command prompt
- Check if Node.js is in your system PATH

### Port 3000 already in use
- Change the port in `server.js`:
  ```javascript
  const PORT = process.env.PORT || 3001;
  ```
- Or kill the process using port 3000

### Dependencies not installing
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

## 📞 Support

For technical support or questions:
- Check the README.md file for detailed documentation
- Review the console logs for error messages
- Ensure all dependencies are installed correctly

## 🎉 Ready to Vote!

Once everything is set up, you'll have a beautiful, fully functional voting application for the FACE OF NEW LIFE STUDY CAMP 2025!

**MTN Mobile Money: 0555256730**
**Reference: Contestant Name** 