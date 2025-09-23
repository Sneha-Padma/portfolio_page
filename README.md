```markdown
# Contact Form with Google Sheets Integration

This project is a simple **Contact Form** that collects user details (Name, Email, Phone Number, and Message) and automatically stores the data into a **Google Sheet** using **Google Apps Script**.

## 🚀 Features
- Collects Name, Email, Phone Number, and Message from users.
- Submissions are stored directly into a Google Sheet.
- Secure form submission with a secret key.
- Easy to set up and deploy.

## 🛠️ Technologies Used
- **HTML, CSS, JavaScript** – for the frontend form.
- **Google Apps Script** – for backend data handling.
- **Google Sheets** – to store the submitted form data.

## 📂 Project Structure
```

project-folder/
│── index.html       # Contact form UI
│── style.css        # Styling for the form
│── script.js        # Handles form submission
│── appscript.gs   #Google Apps Script forhandling request
│── about.html
│── about.css 
│── team.html
│── team.css
│── videos
    │── ads.mp4
    │── anime1.mp4
    │── color.mp4
    │── documentary.mp4
    │── football.mp4
    │── gaming1.mp4
    │── intro.mp4
    │── long.mp4
    │── short1.mp4
│── images
    │── aman.jpg
    │── priya.jpg
    │── rahul.jpg
    │── sneha.jpg
````

## ⚡ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/Sneha-Padma/contact-form-gsheet.git
cd contact-form-gsheet
````

### 2. Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com/).
2. Create a new sheet and name it `Contacts`.
3. Copy the **Google Sheet URL**.

### 3. Deploy Google Apps Script

1. Open [Google Apps Script](https://script.google.com/).
2. Create a new project and paste the code from `appscript.gs`.
3. Replace `"YOUR_GOOGLE_SHEET_URL"` with your sheet URL.
4. Set a secret key in the script (must match `script.js`).
5. Deploy as **Web App** → set access to *Anyone with the link*.

### 4. Connect Frontend with Backend

* In `script.js`, replace the Web App URL and secret key with your own.

### 5. Run Locally

Just open `index.html` in a browser and test the form.
Submitted data will appear in your Google Sheet.

## 📸 Demo Screenshot

![Demo Screenshot](Portfolio_page/images/demo.png)

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repo and submit a pull request.

## 📜 License

This project is licensed under the MIT License.

```

```
