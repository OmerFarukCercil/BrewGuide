const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");
menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label",isOpen ? "Close menu" : "Open menu");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) { 
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label","Open menu")}});          

const THEME_KEY = "brewguide-theme";
const themeButton = document.getElementById("theme-toggle");
function applyTheme(theme)
{
    const isDark = theme === "dark";
    if(isDark)
    {
        document.documentElement.classList.add("dark");
    }
    else
    {
    document.documentElement.classList.remove("dark");
    }
    if(isDark)
    {
        themeButton.textContent = "Light mode";
        themeButton.setAttribute("aria-pressed", "true");
    }      
    else
    {
        themeButton.textContent = "Dark mode";
        themeButton.setAttribute("aria-pressed","false");
    }
}
const savedTheme = localStorage.getItem(THEME_KEY);
if(savedTheme === null){
    applyTheme("light");
}
else{
    applyTheme(savedTheme);
}
themeButton.addEventListener("click", () =>{
    let newTheme;
    if(document.documentElement.classList.contains("dark"))
    {
        newTheme = "light";
    }
    else
    {
        newTheme = "dark";
    }
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
});
