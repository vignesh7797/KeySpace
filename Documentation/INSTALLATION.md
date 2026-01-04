# Installation Guide

## System Requirements

Before installing KeySpace template, ensure your system meets these requirements:

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 9.0.0 or higher (or yarn 1.22.0+)
- **Operating System**: Windows, macOS, or Linux
- **RAM**: Minimum 4GB recommended
- **Disk Space**: At least 500MB free space

## Checking Node.js Installation

Open your terminal and run:

```bash
node --version
npm --version
```

If Node.js is not installed, download it from [nodejs.org](https://nodejs.org/)

## Step-by-Step Installation

### Step 1: Extract Template Files

1. Locate the downloaded `keyspace-template.zip` file
2. Extract it to your desired location:
   - **Windows**: Right-click → Extract All
   - **macOS**: Double-click the zip file
   - **Linux**: `unzip keyspace-template.zip`

### Step 2: Open Terminal/Command Prompt

Navigate to the extracted folder:

```bash
cd keyspace
```

### Step 3: Install Dependencies

Run one of the following commands:

**Using npm:**
```bash
npm install
```

**Using yarn:**
```bash
yarn install
```

This will install all required dependencies:
- React
- React DOM
- Vite
- Tailwind CSS
- Lucide React Icons
- PostCSS
- Autoprefixer
- ESLint and plugins

**Note**: This process may take 2-5 minutes depending on your internet speed.

### Step 4: Start Development Server

After installation completes, start the development server:

**Using npm:**
```bash
npm run dev
```

**Using yarn:**
```bash
yarn dev
```

You should see output similar to:

```
  VITE v7.3.0  ready in 266 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 5: Open in Browser

Open your web browser and navigate to:
```
http://localhost:5173
```

You should see the KeySpace landing page!

## Common Issues & Solutions

### Issue 1: Port Already in Use

**Error**: `Port 5173 is already in use`

**Solution**: 
- Close other applications using port 5173
- Or Vite will automatically use the next available port (5174, 5175, etc.)

### Issue 2: Module Not Found

**Error**: `Cannot find module 'package-name'`

**Solution**:
```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### Issue 3: Permission Denied (macOS/Linux)

**Error**: `EACCES: permission denied`

**Solution**:
```bash
sudo chown -R $(whoami) .
npm install
```

### Issue 4: Node Version Too Old

**Error**: `Node version not supported`

**Solution**: Update Node.js to version 18 or higher from [nodejs.org](https://nodejs.org/)

### Issue 5: npm/yarn Command Not Found

**Solution**: 
1. Restart your terminal
2. If still not working, reinstall Node.js
3. Add Node.js to your system PATH

## IDE Setup (Optional but Recommended)

### Visual Studio Code

1. Install VS Code from [code.visualstudio.com](https://code.visualstudio.com/)
2. Recommended Extensions:
   - **ES7+ React/Redux/React-Native snippets**
   - **Tailwind CSS IntelliSense**
   - **ESLint**
   - **Prettier - Code formatter**
   - **Auto Rename Tag**

### Installing VS Code Extensions

1. Open VS Code
2. Click Extensions icon (Ctrl+Shift+X)
3. Search for extension name
4. Click Install

## Next Steps

After successful installation:

1. Read `CUSTOMIZATION.md` to learn how to customize the template
2. Check `COMPONENTS.md` for component documentation
3. Review `DEPLOYMENT.md` when ready to deploy

## Verifying Installation

To verify everything is working correctly:

1. Development server should be running
2. Browser should display the landing page
3. Hot Module Replacement (HMR) should work - try editing `src/App.jsx` and save; changes should appear immediately without page reload

## Getting Help

If you encounter issues not covered here:

1. Check the main `README.md` file
2. Review error messages carefully
3. Search for similar issues online
4. Contact support: vigneshwaran7797@gmail.com

---

**Congratulations!** 🎉 You've successfully installed KeySpace template. Happy coding!
