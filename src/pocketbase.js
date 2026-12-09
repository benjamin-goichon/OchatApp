// Toutes les fonctions liées à la base de donnée : pocketbase

const DB_URL = "http://127.0.0.1:8090/api/collections/Conversation_1/records";

//récupère l'historique de la conv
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

//stock un message dans pocketbase
const saveMessage = async (message) => {
  const response = await fetch(DB_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
   if (!response.ok) {
    throw new Error(
      `Erreur ${response.status} lors du stockage du message`,
    );
  }
  const data = await response.json();
  return data;
};

export { getMessages, saveMessage };
