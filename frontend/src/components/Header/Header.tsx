 import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header>
        <nav>
            <ul>
                <li>
                    <Link to="/">Главная</Link>
                </li>
            </ul>
            <ul>
                <li>
                    <Link to="/Schedule">Распиcание</Link>
                </li>
            </ul>
        </nav>
    </header>
  )
}
