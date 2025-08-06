# 📍 Place Keeper 📍

**Place Keeper** is a lightweight web app to manage your favorite locations.  
Save places on an interactive Google Map, name them, navigate back, delete them, and export your list as CSV - all stored locally in your browser.

---

## ✨ Features ✨
- **Interactive Google Map** : click to add new locations.
- **Custom naming**          : assign names via a popup modal.
- **Navigation**             : jump to any saved place with "Go".
- **Deletion**               : remove places instantly.
- **CSV export**             : download all places as a CSV file.
- **User customization**     : set email, age, gender, background/text colors, birth date & time.
- **Persistent storage**     : data saved in `localStorage`.

---

## 📂 Structure 📂
- index.html         : Home page.
- places.html        : Places management.
- user-settings.html : User settings.
- css/               : Styling (modular CSS - layout, components, theme, vars).
- js/controllers/    : Page logic controllers.
- js/services/       : Data & utility services.

---

## 🚀 Setup 🚀
**1. Clone the repo :**
```bash
git clone https://github.com/<your-username>/place-keeper.git
cd place-keeper
```

**2. Add your Google Maps API key in places.html :**
```
<script async defer
  src="https://maps.googleapis.com/maps/api/js?key=<GOOGLE API KEY - Place Holder>&callback=onInitMap&loading=async">
</script>
```

**3. Run locally :** Open index.html in your browser. No backend required.

---

## 🛠 Tech Stack 🛠
- HTML5.
- CSS3 (modern styling with CSS variables).
- Vanilla JavaScript.
- Google Maps JavaScript API.
- LocalStorage API.