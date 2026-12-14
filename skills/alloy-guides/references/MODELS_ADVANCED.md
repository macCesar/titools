# Alloy persistence and schema migrations

Use a sync adapter in the model's `config.adapter`. See [model definition and binding](./MODELS.md) for a complete model/controller/view setup.

| Adapter | Storage | Current use |
| --- | --- | --- |
| `sql` | SQLite table | Queryable or growing data |
| `properties` | `Ti.App.Properties` | Small datasets |
| `localStorage` | HTML5 storage | Requires a web-storage environment; not a native Android/iOS adapter |

The current guide lists all three. In released Alloy, `localStorage` directly depends on an HTML5 `localStorage` object; do not select it as native persistence simply because it is listed. `properties` serializes the complete collection on writes and slows down as it grows. Choose `sql` unless the small-dataset case fits.

## Migrations

Changing `columns` does not alter an existing database table. Without a migration, a later version can fail with missing-column errors. SQL migrations run in filename timestamp order:

```javascript
// app/migrations/20260907120000_note.js
migration.up = (migrator) => {
    migrator.createTable({
        columns: {
            id: 'INTEGER PRIMARY KEY AUTOINCREMENT',
            body: 'TEXT',
            done: 'INTEGER'
        }
    });
};

migration.down = (migrator) => {
    migrator.dropTable();
};
```

This creates the initial table; it is not an example of adding a column to an existing table. Supply the migration that corresponds to each subsequent schema change, keeping timestamp order.

## Backbone configuration

Pin Backbone explicitly in `app/config.json` using `"backbone": "1.4.0"`. Both Alloy 3.0.1 and the [3.1.0 template](https://github.com/tidev/alloy/blob/0ef8652e76b1a2772f6ed07d66af6c60b0f68832/Alloy/template/config.json) select it. Check `alloy --version` and the project setting independently, especially in an upgraded project.

Source: [models and collections](https://titaniumsdk.com/docs/alloy/models.md). Adapter and release caveats are checked against released Alloy 3.1.0.
