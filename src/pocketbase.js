// Toutes les fonctions liées à la base de donnée : pocketbase

const MESSAGES_URL = "http://127.0.0.1:8090/api/collections/Messages/records";
const CONVERSATIONS_URL =
  "http://127.0.0.1:8090/api/collections/Conversations/records";

// ----- Messages -----

// Lit les messages d'UNE conversation (filtre sur le champ "conversation")
const getMessages = async (conversationId) => {
  // encodeURIComponent : rend les " et = sans danger dans une URL
  const filter = encodeURIComponent(`conversation="${conversationId}"`);
  const response = await fetch(
    `${MESSAGES_URL}?sort=created&perPage=500&filter=${filter}`,
  );

  if (!response.ok) {
    throw new Error(
      `Erreur ${response.status} lors du chargement de la conversation`,
    );
  }
  const data = await response.json();
  return data.items;
};

// Enregistre un message en base, rattaché à une conversation
const saveMessage = async (message, conversationId) => {
  const response = await fetch(MESSAGES_URL, {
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

// ----- Conversations -----

// Crée une conversation en base et renvoie l'objet créé (avec son id)
const createConversation = async (conversationName) => {
  const response = await fetch(CONVERSATIONS_URL, {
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

// Supprime une conversation (PocketBase ne renvoie rien, donc pas de .json())
const deleteConversation = async (conversationId) => {
  const response = await fetch(`${CONVERSATIONS_URL}/${conversationId}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(
      `Erreur ${response.status} lors de la suppression de la conversation`,
    );
  }
};

// Modifie le titre d'une conversation et renvoie l'objet modifié
const updateConversation = async (newTitle, conversationId) => {
  const response = await fetch(`${CONVERSATIONS_URL}/${conversationId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle }),
  });
  if (!response.ok) {
    console.log(await response.json());
    throw new Error(
      `Erreur ${response.status} lors de la modification de la conversation`,
    );
  }
  const data = await response.json();
  return data;
};

// Lit toutes les conversations enregistrées en base
const getConversations = async () => {
  const response = await fetch(`${CONVERSATIONS_URL}?sort=created&perPage=500`);
  if (!response.ok) {
    throw new Error(
      `Erreur ${response.status} lors du chargement des conversations`,
    );
  }
  const data = await response.json();
  return data.items;
};

export {
  getMessages,
  saveMessage,
  createConversation,
  getConversations,
  deleteConversation,
  updateConversation
};
