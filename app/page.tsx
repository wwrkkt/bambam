import Link from "next/link"
import { ContactForm } from "@/components/contact-form"

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <Link href="/" className="nav-logo">
            🐱 CatWorld
          </Link>
          <div className="nav-menu">
            <Link href="/" className="nav-link active">
              Главная
            </Link>
            <Link href="#breeds" className="nav-link">
              Породы
            </Link>
            <Link href="#contact" className="nav-link">
              Контакты
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Добро пожаловать в мир кошек!</h1>
          <p className="hero-subtitle">Узнайте всё о наших пушистых друзьях</p>
          <a href="#breeds" className="btn-primary">
            Узнать больше
          </a>
        </div>

        {/* Features */}
        <div className="container">
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🏠</div>
              <h3>Уютные компаньоны</h3>
              <p>Кошки делают наш дом теплее и уютнее</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">❤️</div>
              <h3>Преданные друзья</h3>
              <p>Они всегда рядом в трудную минуту</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎮</div>
              <h3>Игривые натуры</h3>
              <p>С ними никогда не бывает скучно</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content container">
        <div className="content-grid">
          <div className="content-text">
            <h2>Интересные факты о кошках</h2>
            <p>
              Кошки - удивительные создания, которые живут рядом с человеком уже тысячи лет. Они обладают уникальными
              способностями и характеристиками.
            </p>
            <ul className="facts-list">
              <li>✨ Кошки спят 12-16 часов в день</li>
              <li>✨ У них отличное ночное зрение</li>
              <li>✨ Могут издавать более 100 различных звуков</li>
              <li>✨ Усы помогают им ориентироваться в пространстве</li>
            </ul>
            <button className="btn-primary">Узнать больше</button>
          </div>
          <div>
            <img src="/cute-orange-cat.png" alt="Милый кот" className="cat-img" />
          </div>
        </div>
      </section>

      {/* Breeds Section */}
      <section id="breeds" className="container">
        <div className="page-header">
          <h1>Популярные породы кошек</h1>
          <p>Познакомьтесь с самыми любимыми породами</p>
        </div>

        <div className="breeds-grid">
          <div className="breed-card">
            <img src="/british-shorthair.png" alt="Британская короткошерстная" className="breed-img" />
            <div className="breed-info">
              <h3>Британская короткошерстная</h3>
              <p>Спокойные и дружелюбные кошки с плюшевой шерстью и круглыми щечками.</p>
              <div className="breed-details">
                <span className="detail">Характер: Спокойный</span>
                <span className="detail">Уход: Простой</span>
                <span className="detail">Размер: Средний</span>
              </div>
              <button className="btn-small">Подробнее</button>
            </div>
          </div>

          <div className="breed-card">
            <img src="/maine-coon-cat.png" alt="Мейн-кун" className="breed-img" />
            <div className="breed-info">
              <h3>Мейн-кун</h3>
              <p>Одна из самых крупных домашних пород с дружелюбным характером.</p>
              <div className="breed-details">
                <span className="detail">Характер: Дружелюбный</span>
                <span className="detail">Уход: Регулярный</span>
                <span className="detail">Размер: Крупный</span>
              </div>
              <button className="btn-small">Подробнее</button>
            </div>
          </div>

          <div className="breed-card">
            <img src="/siamese-cat.png" alt="Сиамская" className="breed-img" />
            <div className="breed-info">
              <h3>Сиамская</h3>
              <p>Элегантные кошки с характерным окрасом и голубыми глазами.</p>
              <div className="breed-details">
                <span className="detail">Характер: Общительный</span>
                <span className="detail">Уход: Простой</span>
                <span className="detail">Размер: Средний</span>
              </div>
              <button className="btn-small">Подробнее</button>
            </div>
          </div>

          <div className="breed-card">
            <img src="/fluffy-persian-cat.png" alt="Персидская" className="breed-img" />
            <div className="breed-info">
              <h3>Персидская</h3>
              <p>Роскошная длинная шерсть и спокойный темперамент.</p>
              <div className="breed-details">
                <span className="detail">Характер: Спокойный</span>
                <span className="detail">Уход: Тщательный</span>
                <span className="detail">Размер: Средний</span>
              </div>
              <button className="btn-small">Подробнее</button>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="container">
        <div className="cta-section">
          <h2>Свяжитесь с нами</h2>
          <p className="mb-8">Есть вопросы? Заполните форму обратной связи, и мы ответим вам в ближайшее время!</p>
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 CatWorld. Все права защищены.</p>
          <p>Сделано с ❤️ для любителей кошек</p>
        </div>
      </footer>
    </>
  )
}
