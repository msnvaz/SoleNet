# Installation Instructions

## ⚠️ IMPORTANT: Windows Long Path Support Required

TensorFlow has very long file paths that exceed Windows' default 260 character limit. You MUST enable Long Path support before installing TensorFlow.

### Option 1: Enable via Registry (Recommended)

1. Press `Win + R`, type `regedit`, and press Enter
2. Navigate to: `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\FileSystem`
3. Find or create a DWORD (32-bit) value named `LongPathsEnabled`
4. Set its value to `1`
5. **Restart your computer**
6. After restart, run: `pip install -r requirements.txt`

### Option 2: Enable via Group Policy (Windows 10/11 Pro)

1. Press `Win + R`, type `gpedit.msc`, and press Enter
2. Navigate to: `Computer Configuration > Administrative Templates > System > Filesystem`
3. Double-click "Enable Win32 long paths"
4. Select "Enabled"
5. Click OK
6. **Restart your computer**
7. After restart, run: `pip install -r requirements.txt`

### Option 3: Enable via PowerShell (Admin Required)

Run PowerShell as Administrator and execute:

```powershell
New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name "LongPathsEnabled" -Value 1 -PropertyType DWORD -Force
```

Then **restart your computer** and run: `pip install -r requirements.txt`

## Installation Steps

1. **Create virtual environment:**
   ```powershell
   python -m venv venv
   ```

2. **Activate virtual environment:**
   ```powershell
   .\venv\Scripts\activate
   ```

3. **Upgrade pip:**
   ```powershell
   python -m pip install --upgrade pip
   ```

4. **Install dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

5. **Run the Flask server:**
   ```powershell
   python app.py
   ```

The server will start on http://localhost:5000

## Troubleshooting

If you still get path errors after enabling Long Path support:
- Make sure you restarted your computer
- Try installing TensorFlow separately: `pip install tensorflow`
- If using a different Python distribution (Anaconda), you may need to enable it there too

## Model Information

The app uses the Keras model directly from:
`../CNNModel/model/final_shoe_classifier.keras`

No conversion to pickle is needed!
