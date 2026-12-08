// =============================================================
// main.js : le point d'entrée de l'application.
// C'est le premier fichier JS chargé par index.html.
// Son seul rôle : afficher le composant App dans la page.
// =============================================================

// "mount" est la fonction de Svelte qui affiche un composant dans la page.
import { mount } from 'svelte'
// Le CSS global (variables, reset...) : importé une fois ici, il s'applique partout.
import './app.css'
// Le composant racine : celui qui contient tous les autres.
import App from './App.svelte'

// On affiche App à l'intérieur de la balise <div id="app"> de index.html.
const app = mount(App, {
  target: document.getElementById('app'),
})



export default app
