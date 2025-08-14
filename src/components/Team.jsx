import React from 'react';
import '../styles/main.css';

function Team() {
  return (
    <section id="team" className="team">
      <div className="container">
        <h2>Команда</h2>
        <div className="team-members">
          {/* Андрей Провкин */}
          <div className="team-member">
            <div className="member-photo">
              <img src="/provkin2.png" alt="Андрей Провкин" />
            </div>
            <div className="member-info">
              <h3>Андрей Провкин</h3>
              <p>Основатель</p>
              <p>Инженер, эксперт ИБ</p>
            </div>
            {/* <div className="member-logos">
              <img src="/logos/mis.png" alt="МИС" />
              <img src="/logos/ib.png" alt="ИБ" />
              <img src="/logos/ingate.png" alt="Ingate" />
            </div> */}
          </div>

          {/* Ирина Провкина */}
          <div className="team-member">
            <div className="member-photo">
              <img src="/provkina.png" alt="Ирина Провкина" />
            </div>
            <div className="member-info">
              <h3>Ирина Провкина</h3>
              <p>Финансовый директор</p>
            </div>
            {/* <div className="member-logos">
              <img src="/logos/mikrox.png" alt="Микрох" />
              <img src="/logos/yukos.png" alt="ЮКОС" />
              <img src="/logos/pwc.png" alt="PwC" />
            </div> */}
          </div>

          {/* Игорь Дьяченко */}
          <div className="team-member">
            <div className="member-photo">
              <img src="/dyachenko2.png" alt="Игорь Дьяченко" />
            </div>
            <div className="member-info">
              <h3>Игорь Дьяченко</h3>
              <p>Системный проектировщик</p>
              <p>К.ф.-м.н., математик</p>
            </div>
            {/* <div className="member-logos">
              <img src="/logos/kribrum.png" alt="Крибрум" />
              <img src="/logos/severstal.png" alt="Северсталь" />
              <img src="/logos/abb.png" alt="ABB" />
              <img src="/logos/pmbok.png" alt="PMBOK" />
            </div> */}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Team;
