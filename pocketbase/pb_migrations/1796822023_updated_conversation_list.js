/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_242975509")

  // update collection data
  unmarshal({
    "name": "Conversations"
  }, collection)

  // remove field
  collection.fields.removeById("relation1653163849")

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_242975509")

  // update collection data
  unmarshal({
    "name": "conversation_list"
  }, collection)

  // add field
  collection.fields.addAt(2, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_2585401799",
    "help": "",
    "hidden": false,
    "id": "relation1653163849",
    "maxSelect": 12,
    "minSelect": 0,
    "name": "relation",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  return app.save(collection)
})
