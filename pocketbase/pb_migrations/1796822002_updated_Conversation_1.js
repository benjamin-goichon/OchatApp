/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2585401799")

  // update collection data
  unmarshal({
    "name": "Messages"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2585401799")

  // update collection data
  unmarshal({
    "name": "Conversation_1"
  }, collection)

  return app.save(collection)
})
