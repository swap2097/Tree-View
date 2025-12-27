import MenuList from "./menu-list";
import "./App.css"

export default function App({ menus = []}) {
  return (
    <div className="tree-view-container">
      <MenuList list={menus} />
    </div>
  )
}