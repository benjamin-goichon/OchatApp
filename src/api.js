// =============================================================
// api.js : tout ce qui parle à l'API d'IA est rangé ici.
// Les composants Svelte n'ont pas besoin de savoir COMMENT on
// parle à l'API, ils appellent juste sendMessage().
// =============================================================

// Adresse de l'API (le "endpoint") : le serveur d'IA tourne en local sur le port 3001.
// "/chat/completions" = "complète cette conversation" → l'IA génère la suite.
const API_URL = "http://localhost:3001/v1/chat/completions";



// Le nom du modèle d'IA à utiliser (une API peut en proposer plusieurs).
const MODEL = "ochat-mini-1";


// Fonction d'envoi de message à l'API d'IA
//
// - "async" : la fonction fait des choses qui prennent du temps (réseau),
//   elle renvoie donc une Promesse. On pourra écrire "await sendMessage(...)".
// - Paramètre "messages" : TOUT l'historique de la conversation, sous forme
//   de tableau d'objets : [{ role: "user", content: "..." }, { role: "assistant", ... }]
//   L'API ne se souvient de rien entre deux appels : on lui renvoie tout à chaque fois.
const sendMessage = async (messages, apiKey) => {
  // fetch() envoie une requête HTTP. "await" = on attend la réponse du serveur
  // avant de passer à la ligne suivante.
  const response = await fetch(API_URL, {
    // CRUD → HTTP : on CRÉE une réponse, donc on utilise POST.
    method: "POST",

    // Les en-têtes : des infos sur la requête (pas les données elles-mêmes).
    headers: {
      // "Bearer <clé>" : façon standard de s'authentifier avec une clé d'API.
      // Les backticks `...` permettent d'insérer une variable avec ${...}.
      Authorization: `Bearer ${apiKey}`,
      // On prévient le serveur que le corps (body) est du JSON.
      "Content-Type": "application/json",
    },

    // Le corps : les données qu'on envoie.
    // HTTP ne transporte que du texte → JSON.stringify transforme l'objet JS en texte JSON.
    body: JSON.stringify({
      model: MODEL,
      // Le tableau a déjà le bon format pour l'API : on le passe tel quel.
      messages: messages,
    }),
  });

  // response.ok vaut true si le code HTTP est entre 200 et 299 (succès).
  // Sinon (401 = mauvaise clé, 404 = mauvaise URL, 500 = serveur planté...),
  // on "lance" une erreur : la fonction s'arrête ici et l'erreur remonte
  // à celui qui a appelé sendMessage (il pourra l'attraper avec try/catch).
  if (!response.ok) {
    throw new Error(`Erreur ${response.status} lors de l'envoi du message`);
  }

  // Le corps de la réponse arrive en texte JSON → .json() le retransforme en objet JS.
  // C'est aussi asynchrone (le corps peut arriver en plusieurs morceaux), d'où le 2e await.
  const result = await response.json();

  // Pratique pour voir la structure complète dans la console du navigateur (F12).
  console.log(result);

  // La réponse ressemble à :
  // { id, model, choices: [ { message: { role: "assistant", content: "..." } } ], usage }
  // On ne renvoie QUE le message, pour qu'il ait le même format { role, content }
  // que les messages déjà présents dans le tableau "conversations".
  return result.choices[0].message;
};

// On exporte la fonction pour pouvoir l'importer dans d'autres fichiers
// (ici : import { sendMessage } from "./api.js" dans App.svelte).
export {sendMessage};
