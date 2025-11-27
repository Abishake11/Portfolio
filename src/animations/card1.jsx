import './card1.css';
import img from '../assets/Images/cf.png'

function Card1() {
    return (
        <>
            <section id="card1" class="card">
                <svg
                    viewBox="0 0 16 16"
                    class="bi bi-image-fill"
                    fill="currentColor"
                    height="40"
                    width="40"
                    xmlns="https://imgs.search.brave.com/UNkdw_PEifHmHTVq9wH509NYdvD7DqcSmZvOLmYGwtc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTIx/NDUxNjcyOC92ZWN0/b3IvZnVycnktbGV0/dGVycy1jYXBpdGFs/LWxldHRlci1zLWls/bHVzdHJhdGlvbi5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/bDNpWFdYQjlISUU1/SHhpWTlIcjNURkxY/T1I4X1ZEN0xhdU5k/bWNTbkdocz0"
                >
                    <path
                        d="M.002 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2V3zm1 9v1a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12zm5-6.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0z"
                    ></path>
                </svg>
                <img src={img} alt="" width="100%"/>
                <div class="card__content">
                    <p class="card__title">24 Crafts of cinema</p>
                    <p class="card__description">
                        Developed a film-themed animated website using HTML and CSS, integrating a scroll animation library and custom CSS effects for
                       an engaging user experience.
                    </p>
                </div>
            </section>

        </>
    )
}

export default Card1