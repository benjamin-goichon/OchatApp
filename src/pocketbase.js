// Toutes les fonctions liées à la base de donnée : pocketbase

const DB_URL = "http://127.0.0.1:8090/api/collections/Messages/records";
const LIST_DB_URL =
  "http://127.0.0.1:8090/api/collections/Conversations/records";

//Lit tous les messages enregistrés en base

const getMessages = async () => {
  const response = await fetch(`${DB_URL}?sort=created&perPage=500`);

  if (!response.ok) {
    throw new Error(
      `Erreur ${response.status} lors du chargement de la conversation`,
    );
  }
  const data = await response.json();
  return data.items;
};

//Enregistre un message en base, rattaché à une conversation

const saveMessage = async (message, conversationId) => {
  const response = await fetch(DB_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      role: message.role,
      content: message.content,
      conversation: conversationId,
    }),
  });
  if (!response.ok) {
    console.log(await response.json());
    throw new Error(`Erreur ${response.status} lors du stockage du message`);
  }
  const data = await response.json();
  return data;
};

// Crée une conversation en base et renvoie l'objet créé (avec son id)

const createConversation = async (conversationName) => {
  const response = await fetch(LIST_DB_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: conversationName }),
  });
  if (!response.ok) {
    console.log(await response.json());
    throw new Error(
      `Erreur ${response.status} lors de la création de la conversation`,
    );
  }
  const data = await response.json();
  return data;
};

//Lit toutes les conversations enregistrées en base

const getConversations = async () => {
  const response = await fetch(`${LIST_DB_URL}?sort=created&perPage=500`);
  if (!response.ok) {
    throw new Error(
      `Erreur ${response.status} lors du chargement de la conversation`,
    );
  }
  const data = await response.json();
  return data.items;
};

export { getMessages, saveMessage, createConversation, getConversations };
