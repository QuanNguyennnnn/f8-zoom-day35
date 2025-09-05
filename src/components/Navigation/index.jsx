import { NavLink } from 'react-router-dom'
import styles from './Navigation.module.scss' // nếu chưa tạo SCSS, vẫn chạy (fallback)

const items = [
  { to: '/', label: 'Home', end: true },
  { to: '/counter',  label: '#1 Counter' },
  { to: '/todo',     label: '#2 Todo' },
  { to: '/profile',  label: '#3 Profile' },
  { to: '/products', label: '#4 Products' },
  { to: '/comments', label: '#5 Comments' },
  { to: '/weather',  label: '#6 Weather' },
  { to: '/buttons',  label: 'Buttons' },
]

export default function Navigation() {
  const cx = (isActive) =>
    (styles?.link || 'navlink') + (isActive ? ' ' + (styles?.active || 'active') : '')

  return (
    <aside className={styles?.sidebar || 'sidebar'}>
      <h1 className={styles?.brand || ''}>F8 React Day35</h1>
      <nav>
        {items.map(i => (
          <NavLink key={i.to} to={i.to} end={i.end} className={({isActive}) => cx(isActive)}>
            {i.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
