import React, { useState } from 'react';

export default function Home() {
const [active, setActive] = useState('reactive');
return (
<div className="layout">
<header className="nav">
<div className="logo">NebulaOS</div>
<button className="cta">Neues Projekt</button>
</header>
<div className="layout-body">
<aside className="sidebar">
{['reactive', 'personal', 'saas'].map(id => (
<div
key={id}
onClick={() => setActive(id)}
className={active === id ? 'item active' : 'item'}
>
{id}
</div>
))}
</aside>
<main className="content">
<h1>Workspace: {active}</h1>
<div className="grid">
<section className="widget">
<h3>Brain / Assets</h3>
<div className="drop">Drag & Drop Dateien hier</div>
</section>
<section className="widget">
<h3>Agent Matrix</h3>
<div>Status: Idle</div>
</section>
<section className="widget">
<h3>Live KPIs</h3>
<div>Umsatz: 0€</div>
</section>
</div>
</main>
</div>
</div>
);
}