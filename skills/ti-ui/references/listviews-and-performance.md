# Lists & tables

> ListView, TableView, and which of the two to reach for.

- Source: https://titaniumsdk.com/docs/build/ui/lists
- Released baseline: Titanium SDK 14.0.1.GA.
- Requirements and platform/version caveats below follow that release unless noted.
- Titanium is maintained by TiDev. The Appcelerator toolchain is retired: there is no `appc` CLI, no Appcelerator Studio and no hosted build service. The supported CLI is `titanium` on npm, invoked as `ti`.

---

Titanium has two scrolling list types. **Reach for `ListView`.**

`TableView` represents rows as view proxies. `ListView` describes row layouts
as templates and supplies item data separately, so it is the recommended
approach for long lists.

Neither is deprecated, and `TableView` is still the simpler thing to reach for
when a "list" is a settings screen of eight fixed rows. Past that, use
`ListView`.

## A list in three parts

A `ListView` holds `ListSection`s, and a section holds items. An item is plain
data, not a view: it says which template to use and what to put in it.

```js
const win = Ti.UI.createWindow({ backgroundColor: 'white' });

const section = Ti.UI.createListSection({ headerTitle: 'Modules' });
section.setItems([
  { properties: { title: 'ti.map' } },
  { properties: { title: 'ti.barcode' } },
  { properties: { title: 'ti.coremotion' } }
]);

const list = Ti.UI.createListView({ sections: [section] });

list.addEventListener('itemclick', (e) => {
  const item = e.section.getItemAt(e.itemIndex);
  Ti.API.info(`tapped ${item.properties.title}`);
});

win.add(list);
win.open();
```

`properties` sets properties on the row itself. With no template, `title` is
the one that shows.

## Templates

A template names the views in a row and gives each one a `bindId`. Items then
address those views by that id, so the data and the layout stay separate.

```js
const template = {
  childTemplates: [
    {
      type: 'Ti.UI.Label',
      bindId: 'name',
      properties: { left: 16, font: { fontSize: 16, fontWeight: 'bold' } }
    },
    {
      type: 'Ti.UI.Label',
      bindId: 'detail',
      properties: { right: 16, color: '#888', font: { fontSize: 14 } }
    }
  ]
};

const list = Ti.UI.createListView({
  templates: { row: template },
  defaultItemTemplate: 'row',
  sections: [section]
});

section.setItems([
  { name: { text: 'ti.map' }, detail: { text: '5.7.0' } },
  { name: { text: 'ti.barcode' }, detail: { text: '4.2.0' } }
]);
```

Each key in an item that is not `properties` or `template` is a `bindId`, and
its value is the properties to set on that view.

> [!IMPORTANT]
> Row views are recycled. Every property a template sets on a row must be set
> by **every** item that uses it, or a row will inherit whatever the last item
> in that slot left behind. Set `color` on one item and not the next and the
> colour follows the recycled view down the list.

## Changing the contents

Replace everything with `setItems`. Add to the end with `appendItems`. Change
one row in place with `updateItemAt`, which is what to use for a checkbox or a
"favourited" state, because it does not rebuild the section.

```js
section.updateItemAt(0, { name: { text: 'ti.map' }, detail: { text: '5.8.0' } });
```

Sections are managed on the list: `appendSection`, `insertSectionAt`,
`replaceSectionAt`, `deleteSectionAt`.

## Which events fire

`itemclick` is the one you want, and it gives you `sectionIndex`, `itemIndex`,
`section` and `bindId` - the last being which view inside the row was tapped,
which is how one row can have a tappable button and a tappable body.

`scrollstart`, `scrolling`, `scrollend`, `dragstart` and `dragend` cover
scrolling. `marker` fires when a row you nominated with `setMarker` comes into
view, which is the hook for loading the next page of results.

## TableView

`TableView` builds rows as real views, so a row is a view you can hold onto and
change directly:

```js
const table = Ti.UI.createTableView({
  data: [
    { title: 'General' },
    { title: 'Notifications' },
    { title: 'Privacy' }
  ]
});

table.addEventListener('click', (e) => Ti.API.info(`row ${e.index}`));
```

That directness is useful for a short fixed list. Prefer template-based
`ListView` for long lists. Avoid treating the TableView model as a guarantee
that native rows are never reused: the released
[TableViewRow API](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/UI/TableViewRow.yml)
documents structural row classes for Android rendering performance.

In SDK 14 on iOS, a `TableViewRow` with `height: 0` can collapse without occupying row space. An unset height still uses the table's `rowHeight`; a positive table-level `rowHeight` or `minRowHeight` remains a lower bound and prevents full collapse. Check those table settings before treating zero as an effective row height. See the [released row contract](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/UI/TableViewRow.yml#L42).

The event is `click`, not `itemclick`.

![Two boxed screenshots labelled iOS and Android, side by side, each showing the same five-item list. On iOS the section header Modules is grey text on the window background above the first row. On Android it is white text on a filled grey bar spanning the width of the list.](https://titaniumsdk.com/docs/guides/list-view.png)

## Safe areas in landscape

On iOS, SDK 14.0.1 keeps list and table rows, headers and footers within the lateral safe area. This includes section headers and footers. A solid opaque `backgroundColor` on a header or footer still fills the width. Images, gradients and translucent backgrounds stop at the inset. Check both orientations on a device with a cutout. Avoid applying the same inset twice. See the [ListView contract](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/UI/ListView.yml#L886-L920), [TableViewSection contract](https://github.com/tidev/titanium-sdk/blob/14_0_1_GA/apidoc/Titanium/UI/TableViewSection.yml#L104-L154) and [Window conventions](platform-conventions.md#safe-areas-and-system-bars).

## Next

[Icons and launch screens](icons-and-splash-screens.md) is what the
app looks like before it opens.
